"use client";

import React, { useState } from "react";
import Image from "next/image";
import Script from "next/script";
import "@styles/app.scss";
import { ethers } from "ethers";

// 🔗 CONTRACT DETAILS
const contractAddress = "0xd9145CCE52D386f254917e481eB44e9943F39138";

const abi = [
  {
    inputs: [
      {
        internalType: "bytes32",
        name: "_hash",
        type: "bytes32",
      },
    ],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "answer",
        type: "string",
      },
    ],
    name: "submitAnswer",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "winner",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
];

const Page = () => {
  const [deduction, setDeduction] = useState("");
  const [account, setAccount] = useState("");

  // 🔗 Connect Wallet (FIXED)
  const connectWallet = async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      alert("Please install MetaMask");
      return null;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setAccount(accounts[0]);
      console.log("Connected:", accounts[0]);

      return accounts[0];
    } catch (error) {
      console.error("Connection error:", error);
      return null;
    }
  };

  // 🚀 Submit Answer (FIXED)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userAccount = await connectWallet();
      if (!userAccount) return;

      console.log("Ethereum:", window.ethereum);
      console.log("User Input:", deduction);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        contractAddress,
        abi,
        signer
      );

      const tx = await contract.submitAnswer(deduction);
      console.log("Transaction sent:", tx.hash);

      await tx.wait();

      alert("✅ Answer submitted to blockchain!");
      setDeduction("");

    } catch (error) {
      console.error("FULL ERROR:", error);
      alert("❌ Transaction failed");
    }
  };

  return (
    <>
      <div className="container">
        <div className="content">
          <h1>Mystery</h1>

          <p><b>Case Title:</b> “The Sinister Night at the Velvet Club”</p>

          <p>
            <b>Case Overview:</b><br />
            Detective Sarah has been called to investigate the murder of Alex
            Romano, a notorious crime lord found dead in his private suite.
          </p>

          <p><b>Crime Scene:</b></p>
          <ul>
            <li>Victim: Alex Romano</li>
            <li>Cause of Death: Multiple stab wounds</li>
            <li>Scene: Messy room, locked door</li>
          </ul>

          <p><b>Suspects:</b></p>
          <ol>
            <li>Lena Martinez</li>
            <li>Vincent Caruso</li>
            <li>Maria Russo</li>
            <li>John Esposito</li>
          </ol>

          <div className="mystery-image">
            <Image
              src="/assets/Designer.png"
              alt="Mystery"
              width={300}
              height={300}
            />
          </div>

          <p><b>Clues and Hints:</b></p>
          <ol>
            <li>Blood-stained knife found</li>
            <li>Lena seen leaving room</li>
            <li>Vince entered before death</li>
            <li>Maria called victim</li>
            <li>Drug evidence found</li>
          </ol>
        </div>

        <div className="input-area">
          <form onSubmit={handleSubmit}>
            <label>Enter Your Deduction:</label>

            <textarea
              value={deduction}
              onChange={(e) => setDeduction(e.target.value)}
              placeholder="Type your answer..."
              required
            />

            <button type="submit">
              Submit to Blockchain
            </button>
          </form>

          {/* 👇 Optional: Show connected account */}
          {account && (
            <p style={{ marginTop: "10px" }}>
              Connected: {account}
            </p>
          )}
        </div>
      </div>

      {/* 🤖 Chatbot Script */}
      <Script id="chatbot-config">
        {`
          window.embeddedChatbotConfig = {
            chatbotId: "0BGRYxvxUsTvzWOp-iSHf",
            domain: "www.chatbase.co"
          };
        `}
      </Script>

      <Script
        src="https://www.chatbase.co/embed.min.js"
        defer
      />
    </>
  );
};

export default Page;