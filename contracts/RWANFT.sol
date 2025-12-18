// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "./interfaces/IRWANFT.sol";

/**
 * @title RWANFT
 * @dev Enterprise-grade ERC721 contract for Real World Assets on Polygon
 * Represents unique real-world assets (cars and properties) with structured on-chain metadata
 */
contract RWANFT is
    ERC721,
    ERC721URIStorage,
    ERC721Burnable,
    Ownable,
    Pausable,
    IRWANFT
{
    uint256 private _tokenIdCounter;
    mapping(uint256 => AssetMetadata) private _assetMetadata;

    error InvalidAssetType();
    error InvalidValuationPrice();
    error InvalidESGScore();
    error TokenDoesNotExist();
    error UnauthorizedAccess();
    error TransferWhilePaused();

    constructor() ERC721("Real World Asset NFT", "RWANFT") {}

    /**
     * @dev Mints a new RWA NFT with comprehensive metadata
     * @param to Recipient address
     * @param uri IPFS or similar URI for asset metadata
     * @param assetType CAR or PROPERTY
     * @param location Physical location of the asset
     * @param valuationPrice Current valuation in wei
     * @param mileage Mileage (for cars, 0 for properties)
     * @param vinOrTitleHash VIN for cars or title hash for properties
     * @param esgScore ESG score (0-100)
     * @return tokenId The newly minted token ID
     */
    function mintAsset(
        address to,
        string memory uri,
        AssetType assetType,
        string memory location,
        uint256 valuationPrice,
        uint256 mileage,
        string memory vinOrTitleHash,
        uint8 esgScore
    ) external onlyOwner returns (uint256) {
        if (to == address(0)) revert UnauthorizedAccess();
        if (valuationPrice == 0) revert InvalidValuationPrice();
        if (esgScore > 100) revert InvalidESGScore();

        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;

        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);

        _assetMetadata[tokenId] = AssetMetadata({
            assetType: assetType,
            location: location,
            valuationPrice: valuationPrice,
            mileage: mileage,
            vinOrTitleHash: vinOrTitleHash,
            esgScore: esgScore
        });

        emit AssetMinted(tokenId, to, assetType, valuationPrice);
        return tokenId;
    }

    /**
     * @dev Retrieves structured metadata for an asset
     * @param tokenId The token ID
     * @return metadata The complete asset metadata struct
     */
    function getAssetMetadata(uint256 tokenId)
        external
        view
        returns (AssetMetadata memory)
    {
        if (!_exists(tokenId)) revert TokenDoesNotExist();
        return _assetMetadata[tokenId];
    }

    /**
     * @dev Updates the metadata of an existing asset (for compliance/valuation updates)
     * @param tokenId The token ID
     * @param metadata The updated metadata
     */
    function updateAssetMetadata(uint256 tokenId, AssetMetadata memory metadata)
        external
        onlyOwner
    {
        if (!_exists(tokenId)) revert TokenDoesNotExist();
        if (metadata.valuationPrice == 0) revert InvalidValuationPrice();
        if (metadata.esgScore > 100) revert InvalidESGScore();

        _assetMetadata[tokenId] = metadata;
        emit AssetUpdated(tokenId, metadata);
    }

    /**
     * @dev Pauses all token transfers for compliance
     */
    function pause() external onlyOwner {
        _pause();
        emit ContractPaused(msg.sender);
    }

    /**
     * @dev Resumes token transfers
     */
    function unpause() external onlyOwner {
        _unpause();
        emit ContractUnpaused(msg.sender);
    }

    /**
     * @dev Returns pause status
     */
    function isPaused() external view returns (bool) {
        return paused();
    }

    /**
     * @dev Override transfer functions to respect pause state
     */
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 tokenId,
        uint256 batchSize
    ) internal override whenNotPaused {
        super._beforeTokenTransfer(from, to, tokenId, batchSize);
    }

    /**
     * @dev Internal function to check if token exists
     */
    function _exists(uint256 tokenId) internal view returns (bool) {
        return _ownerOf(tokenId) != address(0);
    }

    // Required overrides for ERC721 and ERC721URIStorage compatibility
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }

    function _burn(uint256 tokenId)
        internal
        override(ERC721, ERC721URIStorage)
    {
        super._burn(tokenId);
    }
}
