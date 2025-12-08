import './App.css'
import Layout from './components/Layout';
import Hero from './sections/Hero';
import WhatIsCyberSecurity from './sections/WhatIsCyberSecurity';
import Threats from './sections/Threats';
import Importance from './sections/Importance';
import Solutions from './sections/Solutions';
import Conclusion from './sections/Conclusion';

function App() {
  return (
    <Layout>
      <Hero />
      <WhatIsCyberSecurity />
      <Importance />
      <Threats />
      <Solutions />
      <Conclusion />
    </Layout>
  );
}

export default App
