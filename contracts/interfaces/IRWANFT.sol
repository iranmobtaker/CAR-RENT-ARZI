// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";

/**
 * @title IRWANFT
 * @dev Interface for Real World Asset NFT contract
 * Defines the contract structure and key functions for RWA asset management
 */
interface IRWANFT is IERC721 {
    enum AssetType {
        CAR,
        PROPERTY
    }

    struct AssetMetadata {
        AssetType assetType;
        string location;
        uint256 valuationPrice;
        uint256 mileage;
        string vinOrTitleHash;
        uint8 esgScore;
    }

    event AssetMinted(
        uint256 indexed tokenId,
        address indexed owner,
        AssetType assetType,
        uint256 valuationPrice
    );

    event AssetUpdated(uint256 indexed tokenId, AssetMetadata metadata);

    event ContractPaused(address indexed by);

    event ContractUnpaused(address indexed by);

    function mintAsset(
        address to,
        string memory uri,
        AssetType assetType,
        string memory location,
        uint256 valuationPrice,
        uint256 mileage,
        string memory vinOrTitleHash,
        uint8 esgScore
    ) external returns (uint256);

    function getAssetMetadata(uint256 tokenId)
        external
        view
        returns (AssetMetadata memory);

    function updateAssetMetadata(uint256 tokenId, AssetMetadata memory metadata)
        external;

    function pause() external;

    function unpause() external;

    function isPaused() external view returns (bool);
}
