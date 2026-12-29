import Container from './components/Container';
import CountDown from './components/CountDown';
import Form from './components/Form';
import Heading from './components/Heading';
import Logo from './components/Logo';
import Menu from './components/Menu';

function App() {
  return (
    <>
      <Container>
        <Logo />
      </Container>
      <Container>
        <Menu />
      </Container>
      <Container>
        <CountDown />
      </Container>
      <Container>
        <Form />
      </Container>
      <Container>
        <Heading>Ola Mundo</Heading>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero, pariatur?
        Aliquam sint sunt repellendus facilis impedit veniam, sed laborum?
        Quisquam illum delectus vero nulla quasi illo reiciendis debitis dolores
        dignissimos!
      </Container>
    </>
  );
}

export default App;
