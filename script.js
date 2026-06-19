document.getElementById('sendbtn').addEventListener('click',sendmessage);
document.getElementById('messageinput').addEventListener('keypress',function(e){
    if(e.key === 'Enter'){
        sendmessage();
    }
});

function sendmessage(){
    const input = document.getElementById('messageinput');
    const message = input.value.trim();
    if(message === '') return;
    appendmessage('user',message);
    input.value = '';

    setTimeout(()=>{
        appendmessage('bot','Hello! How can I assist you?');
    },1000);
}

function appendmessage(sender,message){
    const chatwindow = document.getElementById('chat-window');
    const messageelement = document.createElement('div');
    messageelement.classList.add('message',sender);
    messageelement.textContent=message;
    chatwindow.appendChild(messageelement);
    chatwindow.scrollTop =chatwindow.scrollHeight;
}