import React, { useState } from "react";

const ComponentList = ({ components }) => {

  const [selected, setSelected] = useState(null);

  return (

    <div>

      <h3>Components</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>

        {components.map((component) => (

          <li
            key={component.id}
            onClick={() => setSelected(component.id)}
            className={
              selected === component.id
                ? "component-item active"
                : "component-item"
            }
          >

            {component.name}

          </li>

        ))}

      </ul>

    </div>

  );

};

export default ComponentList;