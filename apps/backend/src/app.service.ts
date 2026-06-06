import { Injectable, Logger } from '@nestjs/common';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tech: string[];
  challenge: string;
  solution: string;
  imageUrl: string;
}

export class ContactDto {
  subject: string;
  email: string;
  message: string;
}

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  getHello(): string {
    return 'SYSTEM ONLINE - ENGINEER_CORE_V2 API INITIALIZED';
  }

  getProjects(): Project[] {
    return [
      {
        id: "neural-net-monitor",
        title: "NEURAL_NET_MONITOR",
        subtitle: "REAL-TIME TRAFFIC ANALYSIS CLUSTER",
        tech: ["Rust", "gRPC", "InfluxDB", "React", "ThreeJS"],
        challenge: "The existing monitoring infrastructure suffered from severe latency during peak traffic spikes, often delaying critical alerts by up to 120 seconds. We needed a low-level solution capable of processing 1M+ packets per second while providing 3D visualizations of data flow patterns.",
        solution: "Leveraging Rust's memory safety and zero-cost abstractions, we built a custom gRPC streaming engine. The frontend utilized ThreeJS for hardware-accelerated rendering of the network topology, reducing alert latency to sub-50ms across the entire global infrastructure.",
        imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLvCKjglWrb1v9mEQSG1d6xsll5D4fl8ULxSZQf41cz6O4Z3fSIIIRri4Bx7cCxttDZIh3hbk5aXRxjC0lvz59CTzbI93HKfKB0RQZW375j9mLa6sULutjnvpDvvlufqaNbgUog9IUsYSTHHVGYFyZJc0-Z5EQzeC1mUzNqlICPKPoqb1k4Zuo9scSKwQi7oZD-jc1i5Ochstr4W9hGJE7itGRJW1il4GmIKyBd0MRAuGBPpWP8BGAHB0Yfp"
      },
      {
        id: "core-ledger",
        title: "CORE_LEDGER",
        subtitle: "STABLE DECENTRALIZED PROTOCOL",
        tech: ["Solidity", "Hardhat", "Next.js"],
        challenge: "A decentralized autonomous finance protocol optimized for high-frequency settlement and multi-chain liquidity provisioning. Standard smart contract constraints limited our capability to bundle complex governance modules.",
        solution: "Implemented an EIP-2535 Diamond proxy pattern to overcome contract size limits while maintaining a modular upgrade path for the governance modules.",
        imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLtNZ7iYvm9oFmQvtjPvATVZwRTFxWMj2ROjPwFJU7a8ku2486PH1XcvNtHH6kTzZQigA6g_SzCOINbDfwCL-5RCC22qs_yVMFRLPdxXfEFj2jDOX6EIXo7mweM3wiWdwhDaElA6KHI7VdFpFEmmbP1Fo2tLCZxsaAdRZWV9rO1HqowPbL2pae3EOpmMc0a7iSG862vpM46q1o1_U7YIOT0T6e89udAg7JLPsp2OHp4mdb5prfoU4VsaleU"
      },
      {
        id: "quantum-shield",
        title: "QUANTUM_SHIELD",
        subtitle: "POST-QUANTUM CRYPTO WRAPPER",
        tech: ["Lattice-based cryptography", "C++", "OpenSSL"],
        challenge: "Addressed the vulnerability of current RSA/ECC algorithms to Shor's algorithm, implementing lattice-based cryptography for long-term data persistence across enterprise identity systems.",
        solution: "Developed a post-quantum cryptographic wrapper for enterprise identity providers, achieving 0.4ms verification latency and 256-bit lattice-based security.",
        imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLtd21fEN4rIPO2_ArbON3nAXVA9NVGhW-Z-WEeZJ6HdptZJYc7pBGH5G2OpChKtmZpTelRFoXxXnt_jzu9a0sCWybwJqjmNREb3yzajjSUes1jH0qVLQrVFgyDBmDEmJOC36XmbuQZ2mIk-Xzb7OGUU5fes7gwBqlW_EVGKiL6iLcjv1uY3nR3ugk1Q2ey-3UUUq2xPmBrM90Ck6DuftbamdvCGvs_iPpmnYFq-CyIDYjCiGctuAdG0aojx"
      }
    ];
  }

  handleContactSubmit(data: ContactDto): { success: boolean; transactionId: string } {
    const transactionId = 'tx_' + Math.random().toString(36).substring(2, 11);
    this.logger.log(`[CONTACT RECEIVED] Subject: ${data.subject} | Email: ${data.email} | TxID: ${transactionId}`);
    this.logger.log(`[PAYLOAD] ${data.message}`);
    return {
      success: true,
      transactionId
    };
  }
}
