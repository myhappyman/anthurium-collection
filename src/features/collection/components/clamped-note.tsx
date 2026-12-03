"use client";

import { useId, useState } from "react";

/** 이보다 짧은 메모는 접지 않는다 (휴대폰 4줄 남짓) */
const CLAMP_MIN_LENGTH = 140;

type ClampedNoteProps = {
  text: string;
};

/**
 * 기록 페이지의 긴 메모. 휴대폰 폭에서만 4줄로 접고 "더 보기"로 펼친다.
 * 넓은 화면에서는 CSS가 버튼을 숨기고 전문을 그대로 보여 준다.
 */
export function ClampedNote({ text }: ClampedNoteProps) {
  const [open, setOpen] = useState(false);
  const id = useId();

  if (text.length < CLAMP_MIN_LENGTH) {
    return <p className="doc-body">{text}</p>;
  }

  return (
    <div className="note-clamp" data-open={open}>
      <p className="doc-body" id={id}>
        {text}
      </p>
      <button
        aria-controls={id}
        aria-expanded={open}
        className="note-toggle"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {open ? "접기" : "더 보기"}
      </button>
    </div>
  );
}
