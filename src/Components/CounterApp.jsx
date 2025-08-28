import { useState } from 'react'
import styled from 'styled-components'

const Button = styled.button
    `
    width : 150px;
    height : 50px;
    background-color : blue;
    color : white;
    `

const CounterApp = () => {

    let [count, setCount] = useState(0)

    const[data, setData] = useState("Loading");

    let message;
    let remainingClick = 10-count;

    function handleIncrease(){
        setCount(count+=1)
        //console.log(count)
    }

    if(count < 10 ){
        message = (
            <div>
                <h3>You Clicked {count} times.</h3>
                <p>Still {remainingClick} times left</p>
            </div>
        )
    }
    else if (count === 10){
        message = (
            <div>
                <h3>You Clicked {count} times.</h3>
                <p>You unlocked 10% discount</p>
            </div>
        )
    }
    else if (count < 20){
        message = (
            <div>
                <h3>You Clicked {count} times.</h3>
                <p>You are on the way to get more rewards! Keep click for 20% discount</p>
            </div>
        )
    }
    else{
        message = (
            <div>
                <h3>You Clicked {count} times.</h3>
                <p>You've reached top rewards! You're a click master</p>
            </div>
        )
    }

    let displayComp = () => {
        switch(data){
            case "Loading": return <LoadingComp/>
            case "Success": return <SuccessComp/>
            case "Error": return <ErrorComp/>
        }
    }

  return (
    <div>
        <h1> CLick to Unlock rewards 🤑 </h1>
        <Button onClick={handleIncrease}>CLick Me!!</Button>

        {message}

        {/* { count>=10 ? (<p>You unlocked 10% Discount</p>) : 
                      (<p>Click 10 times to unlock the reward</p>)}

        { 
            count >=20
            && <p>You're a Click Master</p>
        } */}

        {displayComp()}
    </div>
  )
}

export default CounterApp

function LoadingComp(){
    return(
        <h6>Loading...</h6>
    )
}

function SuccessComp(){
    return(
        <h6>Success🤑</h6>
    )
}

function ErrorComp(){
    return(
        <h6>Error😭</h6>
    )
}
