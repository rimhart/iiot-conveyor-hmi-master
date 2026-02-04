const mqtt = require('mqtt');

const host = '47.84.93.46';
const port = 1883;

const broker_address = `mqtt://${host}:${port}`;

const client = mqtt.connect(broker_address);

client.on('connect', function () {
    console.log('Connected to MQTT broker');
    
    // Subscribe to the same topic that the publisher uses
    client.subscribe('HutanRimba/VSCodeTest', function (err) {
        if (!err) {
            console.log('Subscribed to topic: HutanRimba/VSCodeTest');
        } else {
            console.log('Failed to subscribe:', err);
        }
    });
});

client.on('message', function (topic, message) {
    console.log(`Received message from topic "${topic}": ${message.toString()}`);
});