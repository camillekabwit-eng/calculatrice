import styled from "styled-components";

export const Container = styled.div`
  width: 320px; background: #141414; padding: 16px;
  border-radius: 12px; margin: 40px auto; font-family: sans-serif;
`;
export const Title = styled.h1` color: #e50914; font-size: 20px; margin: 0 0 12px; `;
export const Screen = styled.div` background: #222222; text-align: right; padding: 12px; border-radius: 8px; min-height: 64px; `;
export const Operation = styled.div` color: #aaa; font-size: 14px; min-height: 18px; `;
export const Value = styled.div` color: white; font-size: 36px; font-weight: bold; overflow: hidden; `;
export const Keypad = styled.div` display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; `;
export const Key = styled.button`
  padding: 18px 0; font-size: 20px; border: none; border-radius: 8px; cursor: pointer; color: white;
  background: ${(p) => p.$variante === "egal" ? "#e50914" : p.$variante === "operateur" ? "#757576" : "#303030"};
  grid-column: ${(p) => (p.$large ? "span 2" : "auto")};
  grid-row: ${(p) => (p.$haute ? "span 2" : "auto")};
`;