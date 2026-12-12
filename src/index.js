const {createServer} = require('./app');
const port = Number(process.env.PORT || 5000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('PORT must be an integer from 1 to 65535'); process.exit(1);
}
const server=createServer();
server.on('error',()=>{console.error('Server could not start. Check port availability.');process.exitCode=1;});
server.listen(port,()=>console.log(`API listening on port ${port}`));
