// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract PesaSmartFaucet is Ownable {
    IERC20 public cUSD;
    mapping(address => mapping(uint256 => bool)) public hasCompleted;
    uint256 public rewardAmount = 0.01 ether; // 0.010 cUSD

    constructor(address _cUSD) Ownable(msg.sender) {
        cUSD = IERC20(_cUSD);
    }

    function completeLesson(uint256 lessonId) external {
        require(
            !hasCompleted[msg.sender][lessonId],
            "Lesson already completed"
        );
        require(cUSD.balanceOf(address(this)) >= rewardAmount, "Faucet empty");

        hasCompleted[msg.sender][lessonId] = true;
        cUSD.transfer(msg.sender, rewardAmount);
    }

    // Allow admin to refill faucet
    function deposit() external payable {}
}
