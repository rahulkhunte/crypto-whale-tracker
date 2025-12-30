require('dotenv').config();
const { ethers } = require('ethers');

class WhaleTracker {
    constructor() {
        // Connect to Ethereum mainnet via Infura
        this.provider = new ethers.JsonRpcProvider(
            `https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`
        );

        this.whaleThreshold = process.env.WHALE_THRESHOLD || 100; // ETH
        this.stats = {
            blocksScanned: 0,
            whalesDetected: 0,
            totalVolume: 0,
            startTime: new Date()
        };
    }

    // Real-time logging with flush
    log(message) {
        const timestamp = new Date().toLocaleTimeString();
        console.log(`[${timestamp}] ${message}`);
    }

    // Check if transaction is whale-sized
    isWhaleTransaction(valueWei) {
        const valueEth = parseFloat(ethers.formatEther(valueWei));
        return valueEth >= this.whaleThreshold;
    }

    // Display whale alert
    displayWhale(tx, valueEth) {
        console.log('\n' + '='.repeat(70));
        console.log('🐋 WHALE DETECTED!');
        console.log('='.repeat(70));
        console.log(`💰 Amount: ${valueEth.toFixed(4)} ETH ($${(valueEth * 2000).toFixed(2)} USD)`);
        console.log(`📤 From:   ${tx.from || 'N/A'}`);
        console.log(`📥 To:     ${tx.to || 'N/A'}`);
        console.log(`🔗 Hash:   ${tx.hash}`);
        console.log('='.repeat(70) + '\n');

        this.stats.whalesDetected++;
        this.stats.totalVolume += valueEth;
    }

    // Display statistics
    displayStats() {
        const runtime = Math.floor((new Date() - this.stats.startTime) / 1000 / 60);
        console.log('\n' + '📊 STATISTICS '.padEnd(70, '-'));
        console.log(`⏱️  Runtime: ${runtime} minutes`);
        console.log(`📦 Blocks scanned: ${this.stats.blocksScanned}`);
        console.log(`🐋 Whales detected: ${this.stats.whalesDetected}`);
        console.log(`💰 Total volume: ${this.stats.totalVolume.toFixed(2)} ETH`);
        console.log('-'.repeat(70) + '\n');
    }

    // Main monitoring function
    async start() {
        this.log('🔍 Starting Crypto Whale Tracker...');
        this.log(`⏱️  Ethereum block time: ~12 seconds`);
        this.log(`🐋 Whale threshold: ${this.whaleThreshold} ETH`);
        this.log('🔄 Press Ctrl+C to stop\n');

        // Display stats every 5 minutes
        setInterval(() => this.displayStats(), 300000);

        // Listen for new blocks
        this.provider.on('block', async (blockNumber) => {
            try {
                this.log(`📦 Scanning block #${blockNumber}...`);
                this.stats.blocksScanned++;

                const block = await this.provider.getBlock(blockNumber, true);

                if (block && block.transactions) {
                    for (const tx of block.transactions) {
                        if (tx.value && this.isWhaleTransaction(tx.value)) {
                            const valueEth = parseFloat(ethers.formatEther(tx.value));
                            this.displayWhale(tx, valueEth);
                        }
                    }
                }
            } catch (error) {
                console.error(`❌ Error: ${error.message}`);
            }
        });

        // Handle graceful shutdown
        process.on('SIGINT', () => {
            console.log('\n🛑 Stopping tracker...');
            this.displayStats();
            process.exit(0);
        });
    }
}

// Run the tracker
const tracker = new WhaleTracker();
tracker.start().catch(console.error);
