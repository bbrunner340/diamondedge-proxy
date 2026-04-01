export default async function handler(req, res) {
 res.setHeader("Access-Control-Allow-Origin", "*");
 res.setHeader("Access-Control-Allow-Methods", "GET");
 if (req.method === "OPTIONS") return res.status(200).end();
 try {
   const url = `https://api.the-odds-api.com/v4/sports/baseball_mlb/odds/?apiKey=6dd51bc3c9019257fc1079972b66edba&regions=us&markets=h2h&oddsFormat=american&bookmakers=draftkings`;
   const response = await fetch(url);
   const data = await response.json();
   res.status(200).json(data);
 } catch (err) {
   res.status(500).json({ error: err.message });
 }
}
