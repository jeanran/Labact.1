import Reactotron from 'reactotron-react-native';

Reactotron
  .configure() 
  .useReactNative() 
  .connect(); 

console.tron = Reactotron;

Reactotron.log('Hello from Reactotron!');
