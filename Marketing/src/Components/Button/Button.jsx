const Button = (props) => {
  return (
    <div>
      <button
        className={props.className}
        onClick={props.onClick}
        icon={props.icon}
      >
        {props.text} {props.icon}
      </button>
    </div>
  );
};

export default Button;
