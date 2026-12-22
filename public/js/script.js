const socket = io();

if(navigator.geolocation){
    navigator.geolocation.watchPosition(
        (position)=>{
        const{latitude,longitude}=position.coords;
        console.log("Latitude:", latitude);
        console.log("Longitude:", longitude);
        socket.emit("send-location",{latitude,longitude});

    },
    (error)=>{
        console.log("Location error:", error.message);
    },
    {
        enableHighAccuracy: true,
        timeout :5000,
        maximumAge:0

    } 
);
}
const map = L.map("map").setView([20,85], 5);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
    attribution:"Open Street Map"
}).addTo(map)

const markers={};

socket.on("receive-location",(data)=>{
    const{id,latitude,longitude}=data;
    map.setView([latitude,longitude],16);
    if(markers[id]){
        markers[id].setLatLng([latitude,longitude]);
    }
    else{
        markers[id]=L.marker([latitude,longitude]).addTo(map);
    }

})
socket.on("user-disconnected",(id)=>{
    if(markers[id]){
        map.removeLayer(markers[id]);
        delete markers[id];
    }
});
