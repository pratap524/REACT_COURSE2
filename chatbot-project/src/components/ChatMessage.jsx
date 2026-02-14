   import { useRef,useEffect } from 'react';
   import Robotprofile from '../assets/robot.png';
   import Userprofile from '../assets/user.png';
   import {ChatMessage} from './ChatMessage';
   function ChatMessages({ chatMessages }) {
        const chatMessagesRef = useRef(null);

        useEffect(() => {
          const containerElem = chatMessagesRef.current;
          if (containerElem) {
            containerElem.scrollTop = containerElem.scrollHeight;
          }
        }, [chatMessages]);

        return (
          <div className="chat-messages-container" ref={chatMessagesRef}>
            {chatMessages.map((chatMessage) => {
              return (
                <ChatMessage
                  message={chatMessage.message}
                  sender={chatMessage.sender}
                  key={chatMessage.id}
                />
              );
            })}
          </div>
        );
      }
         function ChatMessage({ message, sender }) {
              // const message = props.message;
              // const sender = props.sender;
              // const { message, sender } = props;
      
              /*
              if (sender === 'robot') {
                return (
                  <div>
                    <img src="robot.png" width="50" />
                    {message}
                  </div>
                );
              }
              */
      
              return (
                <div className={
                  sender === 'user'
                    ? 'chat-message-user'
                    : 'chat-message-robot'
                }>
                  {sender === 'robot' && (
                    <img src={Robotprofile} className="chat-message-profile" />
                  )}
                  <div className="chat-message-text">
                    {message}
                  </div>
                  {sender === 'user' && (
                    <img src={Userprofile} className="chat-message-profile" />
                  )}
                </div>
              );
            }
            export default ChatMessages;