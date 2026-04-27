import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type BaseProps = {
  label: string;
  hint?: string;
};

type InputProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & {
    textarea?: false;
  };

type TextareaProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    textarea: true;
  };

export function Input(props: InputProps | TextareaProps) {
  const { label, hint } = props;

  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {props.textarea ? (
        <textarea
          className="field__control field__control--textarea"
          {...(() => {
            const { label: _label, hint: _hint, textarea: _textarea, ...rest } = props;
            return rest;
          })()}
        />
      ) : (
        <input
          className="field__control"
          {...(() => {
            const { label: _label, hint: _hint, ...rest } = props;
            return rest;
          })()}
        />
      )}
      {hint ? <span className="field__hint">{hint}</span> : null}
    </label>
  );
}
