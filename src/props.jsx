import React from 'react';

const Component = ({name}) => {
  return (
    <div>
       <link href="/src/style.css" rel="stylesheet"></link>
      <p>This fruit is {name}</p>
       <h1 className="text-3xl font-bold underline">
    Hello world!
  </h1>
     <div className="flex space-x-4">
       <button className="bg-blue-500 text-white px-4 py-2 rounded">Button 1</button>
       <button className="bg-green-500 text-white px-4 py-2 rounded">Button 2</button>
       <button className="bg-red-500 text-white px-4 py-2 rounded">Button 3</button>
     </div>
    </div>
  );
};

export default Component