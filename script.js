let user={
    namee:"Alex",
    age:25,
    city:"New york"
};

const {namee, age, city}=user;

document.querySelector("#name").innerHTML="Name: "+namee;
document.querySelector("#age").innerHTML="Age: "+age;
document.querySelector("#city").innerHTML="City: "+city;