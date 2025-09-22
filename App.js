import React, { useState, useEffect } from "react";
import { FixedSizeList as List } from "react-window";

function UserItem({ user }) {
  return (
    <div style={{ padding: "8px", borderBottom: "1px solid #ccc" }}>
      {user.name} - {user.email}
    </div>
  );
}

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h1>Lista de Usuários</h1>
      <List
        height={300} // altura da lista
        itemCount={users.length} // total de itens
        itemSize={50} // altura de cada item
        width={400} // largura da lista
      >
        {({ index, style }) => (
          <div style={style}>
            <UserItem user={users[index]} />
          </div>
        )}
      </List>
    </div>
  );
}

export default App;
