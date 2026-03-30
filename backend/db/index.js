import mongoose from 'mongoose';
import dns from 'dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);


const MONGO_URI = process.env.MONGO_URI;
console.log(MONGO_URI);

mongoose.connect(`${MONGO_URI}`)

export default mongoose;