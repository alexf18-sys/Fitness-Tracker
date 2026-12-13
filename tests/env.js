// Shared settings for the browser tests.
// APP is the page under test; override with APP=file:///path/to/index.html.
const path=require('path');
module.exports={APP:process.env.APP||'file://'+path.resolve(__dirname,'..','index.html')};
