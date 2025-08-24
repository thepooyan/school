import clsx from "clsx";
import { Accessor, JSX, Setter } from "solid-js";

interface props {
  bind?: [Accessor<any>, Setter<any>],
  validate?: string
  noErrorEmit?: boolean
  errorClass?: string
}
const Input = ( props :JSX.InputHTMLAttributes<HTMLInputElement> & props) => {

  const setBind = () => {
    let bind = props.bind
    if (bind === undefined) return 
    return {
      onkeyup: (e:{currentTarget: HTMLInputElement}) => bind[1](e.currentTarget.value),
      value: bind[0]()
    }
  }

  const errorClass = props.errorClass ? {'data-errorclass': props.errorClass} : {}
  const dataValidate = props.validate ? {'data-validate': props.validate} : {}

  return (
    <input
      {...props}
      class={clsx(
        "p-2 w-full border-1 border-zinc-300 rounded-md bg-transparent min-h-10 placeholder-zinc-400 " +
        props.class,
      )}
      {...setBind()}
      {...errorClass}
      {...dataValidate}
    />
  );
};

export default Input;
