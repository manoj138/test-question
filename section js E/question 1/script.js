let myPromise = new Promise((resolve, reject) => {

    let success = true; 

    if (success) {
        resolve("Promise resolved successfully!");
    } else {
        reject("Something went wrong!");
    }

});
