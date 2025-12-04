require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.28",
  networks: {
    hardhat: {
      chainId:31337,
      forking: {
        url: "https://mainnet.infura.io/v3/d7c04a6d79e647818c1f859bdf796ae7",
      }
    },
  },
};
