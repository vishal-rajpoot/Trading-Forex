import { NextResponse } from "next/server"

// Popular Indian stocks with base prices
const indianStocks = [
  { symbol: "RELIANCE", name: "Reliance Industries", basePrice: 2450.75, sector: "Energy" },
  { symbol: "TCS", name: "Tata Consultancy Services", basePrice: 3680.5, sector: "IT" },
  { symbol: "HDFCBANK", name: "HDFC Bank", basePrice: 1642.3, sector: "Banking" },
  { symbol: "INFY", name: "Infosys", basePrice: 1456.8, sector: "IT" },
  { symbol: "ICICIBANK", name: "ICICI Bank", basePrice: 1089.45, sector: "Banking" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever", basePrice: 2385.6, sector: "FMCG" },
  { symbol: "ITC", name: "ITC Limited", basePrice: 462.35, sector: "FMCG" },
  { symbol: "SBIN", name: "State Bank of India", basePrice: 625.9, sector: "Banking" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", basePrice: 1542.75, sector: "Telecom" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance", basePrice: 6890.25, sector: "Finance" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank", basePrice: 1785.4, sector: "Banking" },
  { symbol: "LT", name: "Larsen & Toubro", basePrice: 3456.8, sector: "Infrastructure" },
  { symbol: "ASIANPAINT", name: "Asian Paints", basePrice: 2890.5, sector: "Paints" },
  { symbol: "MARUTI", name: "Maruti Suzuki", basePrice: 12456.75, sector: "Auto" },
  { symbol: "AXISBANK", name: "Axis Bank", basePrice: 1098.65, sector: "Banking" },
]

function generateStockData() {
  const now = Date.now()

  return indianStocks.map((stock) => {
    // Create deterministic but changing prices based on current time
    const timeVariation = Math.sin(now / 10000 + stock.basePrice) * 0.02
    const randomVariation = (Math.random() - 0.5) * 0.01
    const totalVariation = timeVariation + randomVariation

    const price = stock.basePrice * (1 + totalVariation)
    const change = stock.basePrice * totalVariation
    const changePercent = totalVariation * 100

    // Generate volume (in lakhs)
    const baseVolume = Math.floor(stock.basePrice * 100)
    const volume = Math.floor(baseVolume * (0.8 + Math.random() * 0.4))

    // Calculate high/low
    const high = price * (1 + Math.random() * 0.01)
    const low = price * (1 - Math.random() * 0.01)

    // Market cap in crores
    const marketCap = Math.floor(stock.basePrice * 50000 * (1 + Math.random() * 0.2))

    return {
      symbol: stock.symbol,
      name: stock.name,
      sector: stock.sector,
      price: Number.parseFloat(price.toFixed(2)),
      change: Number.parseFloat(change.toFixed(2)),
      changePercent: Number.parseFloat(changePercent.toFixed(2)),
      volume: volume,
      marketCap: marketCap,
      high: Number.parseFloat(high.toFixed(2)),
      low: Number.parseFloat(low.toFixed(2)),
    }
  })
}

export async function GET() {
  try {
    const stocks = generateStockData()

    return NextResponse.json({
      stocks,
      success: true,
      timestamp: new Date().toISOString(),
      note: "Simulated market data for demonstration",
    })
  } catch (error) {
    console.error("Error generating stock data:", error)
    return NextResponse.json(
      {
        error: "Failed to generate stock data",
        success: false,
      },
      { status: 500 },
    )
  }
}
