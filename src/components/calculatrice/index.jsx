import * as S from "./styles/calculatrice.js";

export default function Calculatrice({ children }) {
  return <S.Container>{children}</S.Container>;
}
Calculatrice.Title = ({ children }) => <S.Title>{children}</S.Title>;
Calculatrice.Screen = ({ operation, value }) => (
  <S.Screen><S.Operation>{operation}</S.Operation><S.Value>{value}</S.Value></S.Screen>
);
Calculatrice.Keypad = ({ children }) => <S.Keypad>{children}</S.Keypad>;
Calculatrice.Key = ({ variante, large, haute, onClick, children }) => (
  <S.Key type="button" $variante={variante} $large={large} $haute={haute} onClick={onClick}>{children}</S.Key>
);