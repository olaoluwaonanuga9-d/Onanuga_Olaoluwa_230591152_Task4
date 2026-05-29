function checkSignal() {

    const location = document.getElementById("location").value;
    const network = document.getElementById("network").value;
    const result = document.getElementById("result");

    if(location === "" || network === ""){
        result.innerHTML = "Please select location and network";
        return;
    }

    let signal = "";

    if(location === "lagos" && network === "mtn"){
        signal = "Excellent 📶📶📶📶";
    }
    else if(location === "abuja" && network === "airtel"){
        signal = "Good 📶📶📶";
    }
    else if(location === "village"){
        signal = "Poor 📶";
    }
    else{
        signal = "Fair 📶📶";
    }

    result.innerHTML = `
        Network: ${network.toUpperCase()} <br>
        Location: ${location.toUpperCase()} <br>
        Signal Strength: ${signal}
    `;
}