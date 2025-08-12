
// this is functional based component

// import React from "react";

// function Man(){
//     return (
//         <h1>Hey i am a man</h1>
//     )
// }

// // OR

// // const Man = () =>{
// //     return <h1>Hey i am a man</h1>;
// // }
// export default Man;

import React from 'react'

function Man(props) {
  return (
    <div>
      <h3>{props.number}</h3>
    </div>
  )
}
export default Man;
