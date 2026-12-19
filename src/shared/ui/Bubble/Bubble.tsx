type BubbleProps = { from: string; text: string; answer?: boolean; enter?: boolean }

export const Bubble = ({ from, text, answer, enter }: BubbleProps) => (
  <p className={['msg', answer && 'done', enter && 'enter'].filter(Boolean).join(' ')}><small>{from}</small><span dir="auto">{text}</span></p>
)
