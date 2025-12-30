# 🐋 Crypto Whale Tracker

Real-time Ethereum blockchain monitoring system that detects and alerts on large transactions (whale activity).

## 🚀 Features

- ⚡ Real-time block monitoring (12-second intervals)
- 🐋 Whale detection with customizable ETH thresholds
- 📊 Transaction analytics and statistics
- 🔔 Instant alerts for large transfers
- 💰 USD value conversion
- ⏱️ Automatic statistics reporting

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **ethers.js v6** - Ethereum library
- **Infura** - Ethereum node provider
- **dotenv** - Environment configuration

## 📋 Prerequisites

- Node.js (v16 or higher)
- Infura API key ([Get one free](https://infura.io/))

## ⚙️ Installation

1. Clone the repository:
```bash
git clone https://github.com/rahulkhunte/crypto-whale-tracker.git
cd crypto-whale-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
INFURA_API_KEY=your_infura_api_key_here
WHALE_THRESHOLD=100
```

## 🚀 Usage

Start the tracker:
```bash
node index.js
```

Output example:
```
[21:45:32] 🔍 Starting Crypto Whale Tracker...
[21:45:32] ⏱️  Ethereum block time: ~12 seconds
[21:45:32] 🐋 Whale threshold: 100 ETH
[21:45:32] 🔄 Press Ctrl+C to stop

[21:45:44] 📦 Scanning block #18945613...

======================================================================
🐋 WHALE DETECTED!
======================================================================
💰 Amount: 523.4567 ETH ($1,046,913.40 USD)
📤 From:   0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
📥 To:     0x28C6c06298d514Db089934071355E5743bf21d60
🔗 Hash:   0xa1b2c3d4e5f6...
======================================================================
```

## 📊 Configuration

Edit `.env` to customize:

- `INFURA_API_KEY` - Your Infura project API key
- `WHALE_THRESHOLD` - Minimum ETH value for whale alerts (default: 100)

## 🎯 Use Cases

- Track whale movements for trading signals
- Monitor large transactions in real-time
- Research blockchain activity patterns
- Build trading bots with whale detection
- Analyze market trends

## 📝 Project Structure

```
crypto-whale-tracker/
├── index.js          # Main whale tracker
├── package.json      # Dependencies
├── .env             # Configuration (create this)
├── .gitignore       # Git ignore rules
└── README.md        # Documentation
```

## 🤝 Contributing

Feel free to fork, improve, and submit pull requests!

## 📄 License

ISC

## 👤 Author

**Rahul Khunte**
- GitHub: [@rahulkhunte](https://github.com/rahulkhunte)
- Email: rahulk.rk903@gmail.com

---

⭐ Star this repo if you find it useful!
