import React from 'react'

const Newsection = () => {
    let myName = "Olaoluwa";
    let myAge = 25;
    let myHobby = "Coding";
    let mySchool = "University of Lagos";

    const increaseAge = () => {
        myAge++;
        console.log(`I am ${myAge} years old`);
        document.getElementById("show2").innerHTML = `My age is now ${myAge}`;
    }
    const clickMe = () => {
        console.log("you don tap am");
    }
    const clickLe = (num) => {
        console.log("you don tap am", num);
    }
    const clickNe = (num) => {
        myAge++;
        let display = `${num} E DEY SHOW `;
        console.log(display);
        document.getElementById("show").innerHTML = display;
    }

    return (
        <>
            <div className='container align-items-center text-center mt-5 bg-body-tertiary p-5'>
                <p>my name is {myName} and i am {myAge} years old. My hobby is {myHobby} and I attend {mySchool}.</p>
                <button className='me-3 bg-info p-3 border-0 rounded-5' onClick={clickMe()}>Don't Click</button>
                <button className='me-3 bg-info p-3 border-0 rounded-5' onClick={() => clickLe(12)}>Don't Click</button>
                <button className='me-3 bg-info p-3 border-0 rounded-5' onClick={() => clickNe(12)}>Don't Click</button>
                <button className='me-3 bg-info p-3 border-0 rounded-5' onClick={increaseAge}>Maybe</button>
                <div id='show'></div>
                <div id='show2'></div>
            </div>
        </>
    )
}

export default Newsection
