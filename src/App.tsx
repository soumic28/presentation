import './App.css'
import Layout from './components/Layout';
import Hero from './sections/Hero';
import Threats from './sections/Threats';
import Importance from './sections/Importance';
import Solutions from './sections/Solutions';
import Conclusion from './sections/Conclusion';

function App() {
  return (
    <Layout>
      <Hero />
      <Threats />
      <Importance />
      <Solutions />
      <Conclusion />
    </Layout>
  );
}

export default App
