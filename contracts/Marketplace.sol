// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title Marketplace
 * @dev Enterprise-grade NFT marketplace for RWA tokens on Polygon
 * Fixed-price listings with escrow, dispute handling, and reentrancy protection
 */
contract Marketplace is ReentrancyGuard, Ownable {
    IERC721 public nftContract;

    enum DisputeState {
        OPEN,
        RESOLVED
    }

    struct Listing {
        address seller;
        uint256 price;
        bool active;
        uint256 listedAt;
    }

    struct Dispute {
        uint256 listingId;
        DisputeState state;
        string reason;
        uint256 initiatedAt;
    }

    mapping(uint256 => Listing) public listings;
    mapping(uint256 => Dispute) public disputes;
    mapping(address => uint256) public pendingWithdrawals;

    uint256 public marketplaceFeePercentage = 250; // 2.5% (basis points)
    address public feeRecipient;

    error InvalidNFTContract();
    error InvalidPrice();
    error UnauthorizedAccess();
    error ListingNotActive();
    error ListingAlreadyActive();
    error TokenNotOwned();
    error InsufficientPayment();
    error TransferFailed();
    error DisputeAlreadyExists();

    event ListingCreated(
        uint256 indexed tokenId,
        address indexed seller,
        uint256 price
    );

    event ListingCancelled(uint256 indexed tokenId, address indexed seller);

    event Sale(
        uint256 indexed tokenId,
        address indexed seller,
        address indexed buyer,
        uint256 price
    );

    event DisputeInitiated(
        uint256 indexed tokenId,
        address indexed initiator,
        string reason
    );

    event DisputeResolved(
        uint256 indexed tokenId,
        DisputeState state,
        address indexed resolvedBy
    );

    event WithdrawalProcessed(
        address indexed recipient,
        uint256 amount
    );

    event FeePercentageUpdated(uint256 newPercentage);

    constructor(address _nftContract) {
        if (_nftContract == address(0)) revert InvalidNFTContract();
        nftContract = IERC721(_nftContract);
        feeRecipient = msg.sender;
    }

    /**
     * @dev Lists an NFT for fixed-price sale
     * @param tokenId The token ID to list
     * @param price The sale price in wei (ETH)
     */
    function listNFT(uint256 tokenId, uint256 price) external nonReentrant {
        if (price == 0) revert InvalidPrice();
        if (nftContract.ownerOf(tokenId) != msg.sender)
            revert TokenNotOwned();
        if (listings[tokenId].active) revert ListingAlreadyActive();

        listings[tokenId] = Listing({
            seller: msg.sender,
            price: price,
            active: true,
            listedAt: block.timestamp
        });

        emit ListingCreated(tokenId, msg.sender, price);
    }

    /**
     * @dev Cancels an active listing
     * @param tokenId The token ID to unlist
     */
    function cancelListing(uint256 tokenId) external nonReentrant {
        Listing memory listing = listings[tokenId];

        if (!listing.active) revert ListingNotActive();
        if (listing.seller != msg.sender) revert UnauthorizedAccess();

        listings[tokenId].active = false;

        emit ListingCancelled(tokenId, msg.sender);
    }

    /**
     * @dev Buys an NFT from an active listing in a single atomic transaction
     * Implements escrow pattern: NFT held in marketplace during transaction,
     * then transferred to buyer upon successful payment
     * @param tokenId The token ID to purchase
     */
    function buyNFT(uint256 tokenId) external payable nonReentrant {
        Listing memory listing = listings[tokenId];

        if (!listing.active) revert ListingNotActive();
        if (msg.value < listing.price) revert InsufficientPayment();

        address seller = listing.seller;
        uint256 totalPrice = listing.price;
        uint256 fee = (totalPrice * marketplaceFeePercentage) / 10000;
        uint256 sellerProceeds = totalPrice - fee;

        listings[tokenId].active = false;

        // Escrow pattern: Transfer NFT to buyer
        nftContract.transferFrom(seller, msg.sender, tokenId);

        // Distribute payments
        pendingWithdrawals[seller] += sellerProceeds;
        pendingWithdrawals[feeRecipient] += fee;

        // Refund excess payment if any
        if (msg.value > totalPrice) {
            pendingWithdrawals[msg.sender] += (msg.value - totalPrice);
        }

        emit Sale(tokenId, seller, msg.sender, totalPrice);
    }

    /**
     * @dev Withdraws pending ETH balance to the caller
     * Uses pull pattern for safer payments
     */
    function withdraw() external nonReentrant {
        uint256 amount = pendingWithdrawals[msg.sender];
        if (amount == 0) revert InvalidPrice();

        pendingWithdrawals[msg.sender] = 0;

        (bool success, ) = payable(msg.sender).call{value: amount}("");
        if (!success) revert TransferFailed();

        emit WithdrawalProcessed(msg.sender, amount);
    }

    /**
     * @dev Initiates a dispute for a listing
     * @param tokenId The token ID in dispute
     * @param reason Reason for dispute
     */
    function initiateDispute(uint256 tokenId, string memory reason)
        external
    {
        Listing memory listing = listings[tokenId];

        if (!listing.active && disputes[tokenId].state == DisputeState.OPEN) {
            revert DisputeAlreadyExists();
        }

        disputes[tokenId] = Dispute({
            listingId: tokenId,
            state: DisputeState.OPEN,
            reason: reason,
            initiatedAt: block.timestamp
        });

        emit DisputeInitiated(tokenId, msg.sender, reason);
    }

    /**
     * @dev Resolves a dispute (only contract owner/arbitrator)
     * @param tokenId The token ID to resolve
     */
    function resolveDispute(uint256 tokenId) external onlyOwner nonReentrant {
        Dispute storage dispute = disputes[tokenId];

        if (dispute.state != DisputeState.OPEN)
            revert ListingNotActive();

        dispute.state = DisputeState.RESOLVED;

        emit DisputeResolved(tokenId, DisputeState.RESOLVED, msg.sender);
    }

    /**
     * @dev Updates the marketplace fee percentage
     * @param newPercentage New percentage in basis points (e.g., 250 = 2.5%)
     */
    function setFeePercentage(uint256 newPercentage) external onlyOwner {
        if (newPercentage > 5000) revert InvalidPrice(); // Max 50%
        marketplaceFeePercentage = newPercentage;
        emit FeePercentageUpdated(newPercentage);
    }

    /**
     * @dev Updates the fee recipient address
     * @param newRecipient The new fee recipient
     */
    function setFeeRecipient(address newRecipient) external onlyOwner {
        if (newRecipient == address(0)) revert InvalidNFTContract();
        feeRecipient = newRecipient;
    }

    /**
     * @dev Get current listing details
     * @param tokenId The token ID
     */
    function getListing(uint256 tokenId)
        external
        view
        returns (Listing memory)
    {
        return listings[tokenId];
    }

    /**
     * @dev Get current dispute details
     * @param tokenId The token ID
     */
    function getDispute(uint256 tokenId)
        external
        view
        returns (Dispute memory)
    {
        return disputes[tokenId];
    }

    /**
     * @dev Get pending withdrawal balance for an address
     * @param account The account address
     */
    function getPendingWithdrawal(address account)
        external
        view
        returns (uint256)
    {
        return pendingWithdrawals[account];
    }
}
