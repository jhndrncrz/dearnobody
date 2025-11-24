'use client';

import { Input, InputWrapperProps, TextareaProps } from '@mantine/core';
import { RichTextEditor } from '@mantine/tiptap';
import StarterKit from '@tiptap/starter-kit';
import { useEditor } from '@tiptap/react';

interface LetterEditorProps {
  value?: string;
  onChange: (value: string) => void;
}

export function LetterEditor(props: LetterEditorProps & InputWrapperProps & TextareaProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit],
    content: props.value,
    onUpdate: ({ editor }) => {
      props.onChange(editor.getHTML())
    }
  });

  return (
    <>
      <Input.Wrapper {...props}>

        <RichTextEditor
          mt='xs'
          editor={editor}
        >
          <RichTextEditor.Toolbar>
            <RichTextEditor.ControlsGroup>
              <RichTextEditor.Bold />
              <RichTextEditor.Italic />
            </RichTextEditor.ControlsGroup>
          </RichTextEditor.Toolbar>

          <RichTextEditor.Content />
        </RichTextEditor>
      </Input.Wrapper>
    </>
  );
}