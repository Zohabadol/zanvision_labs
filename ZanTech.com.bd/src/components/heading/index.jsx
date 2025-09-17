// import React from 'react';

// const Heading = ({ title, description, titleAlign,textAlign}) => {
//   return (
//     <div className={`py-10 px-2`}>
//       <h1
//         className={`text-4xl capitalize font-bold leading-7 font-poppins text-[#002359] ${titleAlign}`}
//       >
//         {title}
//       </h1>
//       {description && (
//         <p
//           className={`text-[19px] font-poppins font-normal leading-8 text-gray-500 ${textAlign}`}
//         >
//           {description}
//         </p>
//       )}
//     </div>
//   );
// };

// export default Heading;

import React from "react";

const Heading = ({ title, description, titleAlign, textAlign }) => {
  // Helper function to wrap text every 50 characters
  const wrapText = (text, maxLineLength) => {
    const regex = new RegExp(`.{1,${maxLineLength}}`, "g");
    return text.match(regex) || [];
  };

  // Split description into lines of 50 characters each
  const wrappedDescription = description ? wrapText(description, 90) : [];

  return (
    <div className="py-10 px-2">
      <h1
        className={`text-2xl md:text-4xl  capitalize font-bold font-poppins text-[#002359] ${titleAlign}`}
      >
        {title}
      </h1>
      {description && (
        <p
          className={`text-[13px] md:text-[19px] font-poppins font-normal leading-[13px] md:leading-[18px] my-2 text-gray-500 ${textAlign}`}
        >
          {wrappedDescription.map((line, index) => (
            <React.Fragment key={index}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </p>
      )}
    </div>
  );
};

export default Heading;
