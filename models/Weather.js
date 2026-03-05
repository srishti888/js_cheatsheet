//Models interact with the database.
//schema like in mysql table schema 
//for how data is stored

import mongoose from "mongoose"

const WeatherSchema = new mongoose.Schema({

    city: String,
    temperature: Number,
    condition: String,
    date: {
        type: Date,
        default: Date.now
    }

})

export default mongoose.model("Weather", WeatherSchema)