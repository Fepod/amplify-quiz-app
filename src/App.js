import { Amplify } from 'aws-amplify';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import awsExports from './aws-exports';
import Quiz from './Quiz';
import { questions } from './quizData';
import './App.css';

Amplify.configure(awsExports);

export default function App() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        <div className="App">
          <header className="App-header">
            <h1>!Bienvenido al Quiz, {user?.username}</h1>
            <button onClick={signOut} className="signout-btn">Cerrar Sesión</button>
          </header>
          <main>
            <Quiz questions={questions} />
          </main>
        </div>
      )}
    </Authenticator>
  );
}
