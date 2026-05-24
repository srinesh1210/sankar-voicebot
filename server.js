const express = require('express');
const app = express();
app.use(express.json());
let userName = '';
function getReply(input) {
  const t = input.toLowerCase().trim();
  const nm = t.match(/(?:peru|naam|name|nenu|i am|main|my name is)\s+([a-z]+)/i);
  if (nm) userName = nm[1].charAt(0).toUpperCase() + nm[1].slice(1);
  const ji = userName ? ' ' + userName + ' ji' : '';
  if (t.match(/namaste|hello|hi |hey/)) return 'Namaste' + ji + '! Meeru meeku welcome chestunnamu. Mee peru cheppagalara?';
  if (t.match(/demo|kavali|show/)) return 'Sure' + ji + '! Free demo schedule chestamu. Morning 10 AM ya Evening 4 PM?';
  if (t.match(/price|cost|kitna|fees/)) return 'Pricing chala flexible hai' + ji + '! Demo mein details clear avutundi!';
  if (t.match(/help|support|problem/)) return 'Bilkul' + ji + '! Meeru 24/7 available unnamu. Cheppandi!';
  if (t.match(/bye|thanks|thank you/)) return 'Dhanyavaad' + ji + '! Subh din ho! Take care!';
  if (t.match(/software|product|crm|erp/)) return 'Maa software bahut powerful hai' + ji + '! Demo lo full details!';
  if (t.match(/contact|phone|email/)) return '+91 9853886666, contact@Sankar.group' + ji + '!';
  if (t.match(/sankar|company|about/)) return 'Meeru Sankar Group ke voice assistant hoon' + ji + '! 24/7 ready!';
  if (t.match(/ok|haan|yes|avunu|accha/)) return 'Baaga' + ji + '! Demo book cheyali - morning ya evening?';
  return 'Meeru mee baat suni' + ji + '. Demo, pricing, support - kuch bhi chahiye cheppandi!';
}
app.post('/api/chat', function(req, res) {
  const msg = req.body.userMessage;
  if (!msg) return res.status(400).json({ error: 'No message' });
  res.json({ response: getReply(msg) });
});
app.post('/api/reset', function(req, res) { userName = ''; res.json({ ok: true }); });
app.use(function(req, res) { res.sendFile(__dirname + '/index.html'); });
var PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', function() { console.log('Server running on port ' + PORT); });
