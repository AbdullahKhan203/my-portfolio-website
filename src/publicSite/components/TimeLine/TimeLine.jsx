// // import React from 'react'
// // import './timeline.css'
// // import {BookOpen, Section} from 'lucide-react'
// // import insta from '../../../assets/instagram.png'
// // import amazon from '../../../assets/amazon.png'
// // import flipkart from '../../../assets/flipkart.png'
// // import google from '../../../assets/google.png'
// // export default function TimeLine() {
// //     let arr=[
// //         {
// //         id:1,
// //          degreeName:'matric',
// //          year:'215-16',
// //          description:"completed with A Grade",
// //          hasLogo: amazon,
// //         },
// //         {
// //             id:2,
// //             degreeName:'FSC. Pre Eng',
// //             year:'2018-2019',
// //             description:"Intermidiate with FSC PRe. Engineering",
// //              hasLogo: flipkart,
// //         },{
// //             id:3,
// //             degreeName:'BSCS',
// //             year:'2019-2023',
// //             description:"Bachelor o CS",
// //              hasLogo: google,
// //     },{
// //             id:4,
// //             degreeName:'BSCS',
// //             year:'2019-2023',
// //             description:"Bachelor o CS",
// //             hasLogo:false
// //     }]
// //   return (
// //     <div className='main'>
// //     <div className="timeline">
// //         {arr.map((elem,i)=>{
// //             console.log("i",i);
            
// //          return <div className={`container`+ `${i%2==0 ? " left-container" : " right-container"}`}>
// //             <img class="logo" src={elem.hasLogo || insta} alt="logo" />
// //             <div className="text-box">
// //             <h2 className="degree">{elem.degreeName}</h2>
// //             <small className="year">{elem.year}</small>
// //             <p className="description">{elem.description}</p>
// //             <div className={`arrow` + `${i%2==0 ? " left-container-arrow" :" right-container-arrow"}`}></div>
// //             </div>
// //         </div>
          
// //         })}

// //     </div>

     
    
// //      </div>
// //   )
// // }



// import React from 'react';
// import './timeline.css';
// import { BookOpen, Section } from 'lucide-react';
// import insta from '../../../assets/instagram.png';
// import amazon from '../../../assets/amazon.png';
// import flipkart from '../../../assets/flipkart.png';
// import google from '../../../assets/google.png';

// export default function TimeLine() {
//     const arr = [
//         {
//             id: 1,
//             degreeName: 'matric',
//             year: '215-16',
//             description: "completed with A Grade",
//             hasLogo: amazon,
//         },
//         {
//             id: 2,
//             degreeName: 'FSC. Pre Eng',
//             year: '2018-2019',
//             description: "Intermidiate with FSC PRe. Engineering",
//             hasLogo: flipkart,
//         },
//         {
//             id: 3,
//             degreeName: 'BSCS',
//             year: '2019-2023',
//             description: "Bachelor o CS",
//             hasLogo: google,
//         },
//         {
//             id: 4,
//             degreeName: 'BSCS',
//             year: '2019-2023',
//             description: "Bachelor o CS",
//             hasLogo: false
//         },
//          {
//             id: 5,
//             degreeName: 'BSCS',
//             year: '2019-2023',
//             description: "Bachelor o CS",
//             hasLogo: false
//         },
//          {
//             id: 3,
//             degreeName: 'BSCS',
//             year: '2019-2023',
//             description: "Bachelor o CS",
//             hasLogo: google,
//         },
//         {
//             id: 4,
//             degreeName: 'BSCS',
//             year: '2019-2023',
//             description: "Bachelor o CS",
//             hasLogo: false
//         }
//     ];

//     // Calculate total animation duration based on array length
//     const totalDuration = arr.length * 1; // 1 second per item
//     return (
   
//         <div className='main'>
//             <div 
//                 className="timeline"
//                 style={{
//                     '--total-duration': `${totalDuration}s`,
//                     '--items-count': arr.length
//                 }}
//             >
//              {arr.map((elem, i) => (
//                     <div 
//                         key={elem.id}
//                         className={`container ${i % 2 === 0 ? "left-container" : "right-container"}`}
//                         style={{
//                             '--delay': `${i}s`
//                         }}
//                     >
//                         <img className="logo" src={elem.hasLogo || insta} alt="logo" />
//                         <div className="text-box">
//                             <h2 className="degree">{elem.degreeName}</h2>
//                             <small className="year">{elem.year}</small>
//                             <p className="description">{elem.description}</p>
//                             <div className={`arrow ${i % 2 === 0 ? "left-container-arrow" : "right-container-arrow"}`}></div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }



import React from 'react';
import './timeline.css';
import { BookOpen, Section } from 'lucide-react';
import insta from '../../../assets/instagram.png';
import amazon from '../../../assets/amazon.png';
import flipkart from '../../../assets/flipkart.png';
import google from '../../../assets/google.png';

export default function TimeLine() {
    const arr = [
        {
            id: 1,
            degreeName: 'matric',
            year: '215-16',
            description: "completed with A Grade",
            hasLogo: amazon,
        },
        {
            id: 2,
            degreeName: 'FSC. Pre Eng',
            year: '2018-2019',
            description: "Intermidiate with FSC PRe. Engineering",
            hasLogo: flipkart,
        },
        {
            id: 3,
            degreeName: 'BSCS',
            year: '2019-2023',
            description: "Bachelor o CS",
            hasLogo: google,
        },
        {
            id: 4,
            degreeName: 'BSCS',
            year: '2019-2023',
            description: "Bachelor o CS",
            hasLogo: false
        },
        {
            id: 5,
            degreeName: 'BSCS',
            year: '2019-2023',
            description: "Bachelor o CS",
            hasLogo: false
        },
        {
            id: 6,
            degreeName: 'BSCS',
            year: '2019-2023',
            description: "Bachelor o CS",
            hasLogo: google,
        },
        {
            id: 7,
            degreeName: 'BSCS',
            year: '2019-2023',
            description: "Bachelor o CS",
            hasLogo: false
        }
    ];

    // Calculate total animation duration based on array length
    const totalDuration = arr.length * 1; // 1 second per item

    if (arr.length === 0) {
        return (
            <div className="no-data-container" >
                <BookOpen size={48} className="data-not-found-icon" />
                <h2>No timeline data available</h2>
                <p>Please check back later or add timeline items</p>
            </div>
        );
    }

    return (
        <div className='main'>
            <div 
                className="timeline"
                style={{
                    '--total-duration': `${totalDuration}s`,
                    '--items-count': arr.length
                }}
            >
                {arr.map((elem, i) => (
                    <div 
                        key={elem.id}
                        className={`container ${i % 2 === 0 ? "left-container" : "right-container"}`}
                        style={{
                            '--delay': `${i}s`
                        }}
                    >
                        <img 
                            className="logo" 
                            src={elem.hasLogo || insta} 
                            alt="logo" 
                            onError={(e) => {
                                e.target.src = insta;
                                e.target.onerror = null;
                            }}
                        />
                        <div className="text-box">
                            <h2 className="degree">{elem.degreeName}</h2>
                            <small className="year">{elem.year}</small>
                            <p className="description">{elem.description}</p>
                            <div className={`arrow ${i % 2 === 0 ? "left-container-arrow" : "right-container-arrow"}`}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}