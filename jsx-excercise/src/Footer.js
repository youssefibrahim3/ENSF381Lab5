//render a simple <footer> that displays it alongside the first names of the members of your group. 
import React from 'react';
import users from './users';

const Footer = () => {
  return (
    <footer>
        <p>Group Members:</p>
        <ul>
            {users.map((user) => (
                <li key={user.id}>{user.first_name}</li>
            ))}
        </ul>
    </footer>
  );
}

export default Footer;