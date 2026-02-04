const http = require('http');
const mqtt = require('mqtt');
const fs = require('fs');
const host = '47.84.93.46';
const port = 1883;

const broker_address = `mqtt://${host}:${port}`;

const client = mqtt.connect(broker_address);

var i = 0;

client.on('connect', function () {
    console.log('Connected to MQTT broker');
    
    setInterval(function(){
        i++;
        let message = `iterasi ke-${i}`;
        client.publish('HutanRimba/VSCodeTest', message);
    },500)
});