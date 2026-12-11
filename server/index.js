require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { ObjectId } = require('mongodb');
const { connectDB, getDB } = require('./db');
const { createToken, requireAuth } = require('./auth');
const { generate, parseJSON } = require('./gemini');
const app = express();
app.use(cors()); app.use(express.json({ limit: '1mb' })); app.use(express.static('public'));
const safeUser = u => ({ id: u._id.toString(), name: u.name, email: u.email });
app.post('/api/auth/register', async (req,res) => {
  try { const {name,email,password}=req.body; if(!name?.trim()||!email||!password||password.length<6) return res.status(400).json({error:'Enter your name, a valid email and a password with at least 6 characters.'});
    const users=getDB().collection('users'); const normalized=email.trim().toLowerCase(); if(await users.findOne({email:normalized})) return res.status(409).json({error:'An account with this email already exists.'});
    const user={name:name.trim(),email:normalized,password:await bcrypt.hash(password,10),createdAt:new Date()}; const result=await users.insertOne(user); user._id=result.insertedId; res.json({token:createToken(user),user:safeUser(user)});
  } catch(e){res.status(500).json({error:e.message||'Could not create account.'});}
});
app.post('/api/auth/login', async(req,res)=>{try{const email=(req.body.email||'').trim().toLowerCase();const user=await getDB().collection('users').findOne({email});if(!user||!await bcrypt.compare(req.body.password||'',user.password))return res.status(401).json({error:'Incorrect email or password.'});res.json({token:createToken(user),user:safeUser(user)});}catch(e){res.status(500).json({error:e.message});}});
app.get('/api/me',requireAuth,async(req,res)=>{const u=await getDB().collection('users').findOne({_id:new ObjectId(req.user.userId)},{projection:{password:0}});if(!u)return res.status(404).json({error:'User not found'});res.json({user:safeUser(u)});});
app.get('/api/progress',requireAuth,async(req,res)=>{const rows=await getDB().collection('activities').find({userId:req.user.userId}).sort({createdAt:-1}).limit(30).toArray();const quizzes=rows.filter(x=>x.type==='quiz');const avg=quizzes.length?Math.round(quizzes.reduce((s,x)=>s+(x.score||0),0)/quizzes.length):0;res.json({activities:rows,stats:{activities:rows.length,quizzes:quizzes.length,average:avg}});});
app.post('/api/ai/explain',requireAuth,async(req,res)=>{try{const {topic,level='Beginner'}=req.body;if(!topic?.trim())return res.status(400).json({error:'Enter a topic first.'});const answer=await generate(`You are a friendly personal tutor. Explain "${topic}" to a ${level} learner. Use a short heading, simple explanation, one practical example, and 3 key takeaways. Be accurate and clear.`);await getDB().collection('activities').insertOne({userId:req.user.userId,type:'lesson',title:`Learned: ${topic}`,createdAt:new Date()});res.json({answer});}catch(e){res.status(500).json({error:e.message});}});
app.post('/api/ai/quiz',requireAuth,async(req,res)=>{try{const {topic,difficulty='Medium',count=5}=req.body;if(!topic?.trim())return res.status(400).json({error:'Enter a quiz topic.'});const raw=await generate(`Create ${Math.min(10,Math.max(3,Number(count)||5))} ${difficulty} multiple-choice questions about ${topic}. Return ONLY valid JSON in this exact shape: {"questions":[{"question":"...","options":["A...","B...","C...","D..."],"answer":0,"explanation":"..."}]}. answer is zero-based option index.`);const quiz=parseJSON(raw);if(!Array.isArray(quiz.questions))throw new Error('Quiz format was invalid. Please try again.');res.json(quiz);}catch(e){res.status(500).json({error:e.message});}});
app.post('/api/ai/quiz/submit',requireAuth,async(req,res)=>{try{const {topic,score,total}=req.body;const pct=Math.round((Number(score)/Math.max(1,Number(total)))*100);await getDB().collection('activities').insertOne({userId:req.user.userId,type:'quiz',title:`Quiz: ${topic}`,score:pct,total:Number(total),createdAt:new Date()});res.json({saved:true,percentage:pct});}catch(e){res.status(500).json({error:e.message});}});
app.post('/api/ai/plan',requireAuth,async(req,res)=>{try{const {goal='Improve my skills',days=7,hours=1}=req.body;const raw=await generate(`Create a practical ${days}-day study plan for: ${goal}. Learner can study ${hours} hours daily. Return ONLY JSON: {"title":"...","summary":"...","days":[{"day":1,"topic":"...","tasks":["...","..."],"duration":"..."}]}.`);res.json(parseJSON(raw));}catch(e){res.status(500).json({error:e.message});}});
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({error:'Unexpected server error.'});});
const PORT = process.env.PORT || 10000;

async function startServer() {
  try {
    await connectDB();
    console.log('MongoDB connected successfully');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`AI Learn server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
}

startServer();
