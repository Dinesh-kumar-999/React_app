
// This class component

import React, { Component } from "react";
import PersonStyle from './Person.module.css';

class Person extends Component {
    constructor(props) {
        super(props);
        this.props=props;
        // this.state={
        //     name:"Dinesh",
        //     age: 25
        // };
    }
    // nameChangeHandler(){
    //     // console.log(this.state)
    //     this.setState({name:"dinu", age:34});
    // }
    render() {
        
        const style={
            fontSize: "60px",
            color: "red",
        }
        return (
            <div className={PersonStyle.PersonBox} onClick={this.props.remove}>
                {this.props.index}
                <h1>
                
                       <lable className={PersonStyle.Label}>Name</lable>: <i>{this.props.name}</i>
                       <br />
                       <lable style={style}>Age</lable>: <i style={{color:"blue",}}>{this.props.age}</i>
                    
                    {/* <br/>
                    <button onClick={this.nameChangeHandler.bind(this)}>Click me</button> */}
                </h1>
               
            </div>
        );
        // return React.createElement(
        //     'div',
        //     {class:'App-header'},
        //     React.createElement(
        //         'h1',
        //         null,
        //         React.createElement(
        //             'i',
        //             null,
        //             'welcom here'
        //         )
        //     )

        // );
    }
}
export default Person;