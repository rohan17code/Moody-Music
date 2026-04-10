const express = require('express');
const multer = require('multer');   // form-data ke data ko read kr sake that,s why we use it
const uploadFile = require('../service/storage.service'); 
const router = express.Router();   // alag se API create ke liye we use-> express.Router
const songModel = require("../models/song.model");

const upload = multer({storage:multer.memoryStorage()});   // multer store file in memoryStorage(RAM) temproray

/*
title
artist
audioFile
mood
*/

router.post('/songs',upload.single("audio"),async (req,res)=>{     // main work of this api -> song ko upload krna
    console.log(req.body);    // title and artist data comes here
    console.log(req.file);    // file data comes here (song file)

    const fileData = await uploadFile(req.file);
    
    const song = await songModel.create({
        title:req.body.title,
        artist:req.body.artist,
        audio:fileData.url,
        mood:req.body.mood
    })

    res.status(201).json({    //201 status code bcz es API me ek song create krna hai
        message: 'Song created successfully',
        song: song
    });
})


//get API -> backend se frontend pe song leke jayegi
router.get('/songs',async(req,res)=>{
    const { mood } = req.query;  // mood in query not in body

    const songs = await songModel.find({
        mood: mood  // wo query lani hai jo mood yha aayega
    })
    res.status(200).json({
        message:"songs fetch success",
        songs
    })
})

module.exports = router;