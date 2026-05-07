// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TreasureHunt {

    bytes32 private answerHash;
    address public winner;

    constructor(bytes32 _hash) {
        answerHash = _hash;
    }

    function submitAnswer(string memory answer) public {
        if (keccak256(abi.encodePacked(answer)) == answerHash) {
            winner = msg.sender;
        }
    }
}