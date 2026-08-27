let out = document.getElementById("out");

function run() {
    out.textContent = "";

    question1();
}

function question1() {
    let p = new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Data fetched successfully");
        }, 2000);
    });

    p.then(function(data) {
        out.textContent += "Q1: " + data + "\n";
        question2();
    });
}

function question2() {
    let age = 20;

    let p = new Promise(function(resolve, reject) {
        if (age >= 18) {
            resolve("Eligible");
        } else {
            reject("Not Eligible");
        }
    });

    p.then(function(data) {
        out.textContent += "Q2: " + data + "\n";
        question3();
    }).catch(function(error) {
        out.textContent += "Q2: " + error + "\n";
        question3();
    });
}

function loginUser() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Login successful");
        }, 1000);
    });
}

function getUserDetails() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("User details received");
        }, 1000);
    });
}

function getUserOrders() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("User orders received");
        }, 1000);
    });
}

function question3() {
    loginUser()
        .then(function(data) {
            out.textContent += "Q3: " + data + "\n";
            return getUserDetails();
        })
        .then(function(data) {
            out.textContent += data + "\n";
            return getUserOrders();
        })
        .then(function(data) {
            out.textContent += data + "\n";
            question4();
        });
}

function question4() {
    let users = new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Users fetched");
        }, 1000);
    });

    let products = new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Products fetched");
        }, 2000);
    });

    let orders = new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Orders fetched");
        }, 1500);
    });

    Promise.all([users, products, orders])
        .then(function(data) {
            out.textContent += "Q4:\n";
            out.textContent += data.join("\n") + "\n";
            question5();
        });
}

function getData() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Data received");
        }, 2000);
    });
}

async function question5() {
    let data = await getData();

    out.textContent += "Q5: " + data + "\n";

    question6();
}

async function question6() {
    function getError() {
        return Promise.reject("Unable to fetch data");
    }

    try {
        await getError();
    } catch (error) {
        out.textContent += "Q6: Error: " + error + "\n";
    }

    question7();
}

function getUser() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("User data");
        }, 1000);
    });
}

function getProfile() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Profile data");
        }, 1000);
    });
}

function getPosts() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Posts data");
        }, 1000);
    });
}

async function question7() {
    let user = await getUser();
    out.textContent += "Q7: " + user + "\n";

    let profile = await getProfile();
    out.textContent += profile + "\n";

    let posts = await getPosts();
    out.textContent += posts + "\n";
}