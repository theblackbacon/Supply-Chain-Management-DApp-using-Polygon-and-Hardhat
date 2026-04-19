// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title HassanMustafaSupplyChain
 * @notice Tamper-resistant supply-chain tracking with role-based handoff logic.
 */
contract HassanMustafaSupplyChain is AccessControl {
    bytes32 public constant MANUFACTURER_ROLE = keccak256("MANUFACTURER_ROLE");
    bytes32 public constant DISTRIBUTOR_ROLE = keccak256("DISTRIBUTOR_ROLE");
    bytes32 public constant RETAILER_ROLE = keccak256("RETAILER_ROLE");
    bytes32 public constant CUSTOMER_ROLE = keccak256("CUSTOMER_ROLE");

    enum ProductStatus {
        Manufactured,
        InTransit,
        Delivered
    }

    struct Product {
        uint256 productId;
        string name;
        string description;
        address currentOwner;
        ProductStatus status;
        bool exists;
    }

    struct HistoryRecord {
        uint256 timestamp;
        address from;
        address to;
        ProductStatus status;
        address actor;
        string action;
    }

    mapping(uint256 => Product) private products;
    mapping(uint256 => HistoryRecord[]) private history;

    event ProductRegistered(
        uint256 indexed productId,
        string name,
        address indexed manufacturer,
        uint256 timestamp
    );

    event OwnershipTransferred(
        uint256 indexed productId,
        address indexed from,
        address indexed to,
        ProductStatus status,
        uint256 timestamp
    );

    error ProductAlreadyExists(uint256 productId);
    error ProductNotFound(uint256 productId);
    error InvalidAddress();
    error InvalidRoleTransfer(address from, address to);
    error UnauthorizedTransfer(address caller, address owner);

    constructor(address admin) {
        if (admin == address(0)) revert InvalidAddress();

        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(MANUFACTURER_ROLE, admin);
    }

    /**
     * @notice Registers a new product in the supply chain.
     * @dev Callable only by an address with MANUFACTURER_ROLE.
     */
    function registerProduct(
        uint256 productId,
        string calldata name,
        string calldata description
    ) external onlyRole(MANUFACTURER_ROLE) {
        if (products[productId].exists) revert ProductAlreadyExists(productId);

        products[productId] = Product({
            productId: productId,
            name: name,
            description: description,
            currentOwner: msg.sender,
            status: ProductStatus.Manufactured,
            exists: true
        });

        history[productId].push(
            HistoryRecord({
                timestamp: block.timestamp,
                from: address(0),
                to: msg.sender,
                status: ProductStatus.Manufactured,
                actor: msg.sender,
                action: "Product registered by manufacturer"
            })
        );

        emit ProductRegistered(productId, name, msg.sender, block.timestamp);
    }

    /**
     * @notice Transfers product ownership to the next role in the chain.
     * @dev Valid progression: Manufacturer->Distributor->Retailer->Customer.
     */
    function transferOwnership(uint256 productId, address newOwner) external {
        if (newOwner == address(0)) revert InvalidAddress();

        Product storage product = products[productId];
        if (!product.exists) revert ProductNotFound(productId);
        if (msg.sender != product.currentOwner)
            revert UnauthorizedTransfer(msg.sender, product.currentOwner);

        _enforceValidTransition(msg.sender, newOwner);

        address oldOwner = product.currentOwner;
        product.currentOwner = newOwner;

        if (hasRole(CUSTOMER_ROLE, newOwner)) {
            product.status = ProductStatus.Delivered;
        } else {
            product.status = ProductStatus.InTransit;
        }

        history[productId].push(
            HistoryRecord({
                timestamp: block.timestamp,
                from: oldOwner,
                to: newOwner,
                status: product.status,
                actor: msg.sender,
                action: "Ownership transferred"
            })
        );

        emit OwnershipTransferred(
            productId,
            oldOwner,
            newOwner,
            product.status,
            block.timestamp
        );
    }

    function getProduct(
        uint256 productId
    ) external view returns (Product memory) {
        Product memory product = products[productId];
        if (!product.exists) revert ProductNotFound(productId);
        return product;
    }

    /**
     * @notice Returns complete product audit trail.
     */
    function getProductHistory(
        uint256 productId
    ) external view returns (HistoryRecord[] memory) {
        if (!products[productId].exists) revert ProductNotFound(productId);
        return history[productId];
    }

    function assignRole(
        bytes32 role,
        address account
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        if (account == address(0)) revert InvalidAddress();
        _grantRole(role, account);
    }

    function _enforceValidTransition(address from, address to) internal view {
        bool isManufacturerToDistributor =
            hasRole(MANUFACTURER_ROLE, from) && hasRole(DISTRIBUTOR_ROLE, to);
        bool isDistributorToRetailer =
            hasRole(DISTRIBUTOR_ROLE, from) && hasRole(RETAILER_ROLE, to);
        bool isRetailerToCustomer =
            hasRole(RETAILER_ROLE, from) && hasRole(CUSTOMER_ROLE, to);

        if (
            !isManufacturerToDistributor &&
            !isDistributorToRetailer &&
            !isRetailerToCustomer
        ) {
            revert InvalidRoleTransfer(from, to);
        }
    }
}