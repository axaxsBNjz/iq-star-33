const { Client, GatewayIntentBits } = require('discord.js')

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.once('ready', () => {
    console.log(`bot is ready ${client.user.tag}`);
});

client.login('MTMzOTMyMzU3Mzg0Mzc4Nzg0Ng.Gj2dBq.rEt_oFDXJM6f1c-kwaDQDBR-AYvKGS7ABeHNAM');