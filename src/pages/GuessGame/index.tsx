import React, { useState, useEffect } from 'react';

const GuessGame: React.FC = () => {
  const [numberToGuess, setNumberToGuess] = useState<number>(0);
  const [guessValue, setGuessValue] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(0);
  const [history, setHistory] = useState<{ msg: string; type: string }[]>([]);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  const generateRandomNumber = () => {
    return Math.floor(Math.random() * 100) + 1;
  };

  const startNewGame = () => {
    setNumberToGuess(generateRandomNumber());
    setAttempts(0);
    setHistory([]);
    setGuessValue('');
    setIsGameOver(false);
  };

  useEffect(() => {
    startNewGame();
  }, []);

  const checkNumber = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (guessValue === "") {
      const emptyMsg = { msg: "⛔ Hãy nhập một số trước!", type: "error" };
      setHistory([emptyMsg, ...history]);
      return;
    }

    const num = parseInt(guessValue);

    // --- BẮT ĐẦU PHẦN THÊM GIỚI HẠN 1-100 ---
    if (num < 1 || num > 100) {
      const limitMsg = { msg: `🚫 Số ${num} nằm ngoài phạm vi 1-100!`, type: "error" };
      setHistory([limitMsg, ...history]);
      setGuessValue(''); // Xóa ô nhập để người dùng nhập lại
      return; // Dừng lại ở đây, không tính lượt đoán (attempts)
    }
    // --- KẾT THÚC PHẦN THÊM ---

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    let message = "";
    let type = "";

    if (num === numberToGuess) {
      message = `🎉 Chúc mừng! Bạn đã đoán đúng số ${numberToGuess}!`;
      type = "win";
      setIsGameOver(true);
    } else if (newAttempts >= 10) {
      message = `❌ Bạn đã hết lượt! Số đúng là ${numberToGuess}.`;
      type = "lose";
      setIsGameOver(true);
    } else if (num < numberToGuess) {
      message = `⚓ Số ${num} là quá THẤP!`;
      type = "low";
    } else {
      message = `🎈 Số ${num} là quá CAO!`;
      type = "high";
    }

    setHistory([{ msg: message, type }, ...history]);
    setGuessValue('');
  };

  return (
    <div style={styles.container}>
      <div style={styles.main}>
        <img src="https://www.kirupa.com/icon/1f369.svg" alt="donut" style={styles.logo} />
        <h1 style={styles.title}>Guess the Number</h1>

        <form onSubmit={checkNumber} style={styles.form}>
          <input
            placeholder="nhập số 1-100"
            inputMode="decimal"
            type="number"
            min="1"   // Thêm thuộc tính HTML để hỗ trợ chặn ở trình duyệt
            max="100" // Thêm thuộc tính HTML để hỗ trợ chặn ở trình duyệt
            value={guessValue}
            onChange={(e) => setGuessValue(e.target.value)}
            disabled={isGameOver}
            style={styles.input}
          />
          <button type="submit" style={styles.guessButton} disabled={isGameOver}>
            Đoán
          </button>
        </form>

        {isGameOver && (
          <button onClick={startNewGame} style={styles.retryButton}>
            Chơi lại từ đầu
          </button>
        )}

        <div id="results" style={styles.resultsBox}>
          <p style={{ fontWeight: 'bold', borderBottom: '1px solid #000', paddingBottom: '5px' }}>
            Lịch sử đoán ({attempts}/10):
          </p>
          {history.map((item, index) => (
            <p key={index} style={{
              ...styles.resultItem,
              color: item.type === 'win' ? '#27ae60' : (item.type === 'lose' || item.type === 'error' ? '#c0392b' : '#000')
            }}>
              {item.msg}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- PHONG CÁCH CSS (STYLES) ---
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    fontFamily: 'monospace',
    backgroundColor: '#FDE74C', // Màu vàng đặc trưng
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    padding: '40px 20px',
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    maxWidth: '500px',
  },
  logo: {
    width: '100px',
    marginBottom: '20px',
  },
  title: {
    fontSize: '48px',
    margin: '20px 0',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  form: {
    display: 'grid',
    gridTemplateColumns: '1fr 120px',
    width: '100%',
    marginBottom: '20px',
  },
  input: {
    padding: '15px',
    margin: '5px',
    fontFamily: 'monospace',
    fontWeight: 'bold',
    fontSize: '20px',
    border: '3px solid black',
    borderRadius: '10px',
    textAlign: 'center',
  },
  guessButton: {
    padding: '15px',
    margin: '5px',
    fontFamily: 'monospace',
    fontWeight: 'bold',
    fontSize: '20px',
    border: '3px solid black',
    borderRadius: '10px',
    backgroundColor: '#b2deff',
    cursor: 'pointer',
  },
  retryButton: {
    padding: '10px 20px',
    marginBottom: '20px',
    fontFamily: 'monospace',
    fontWeight: 'bold',
    border: '2px solid black',
    borderRadius: '5px',
    backgroundColor: '#fff',
    cursor: 'pointer',
  },
  resultsBox: {
    width: '100%',
    maxHeight: '300px',
    overflowY: 'auto',
    backgroundColor: 'rgba(255, 255, 255, 0.44)',
    borderRadius: '10px',
    padding: '15px',
    border: '1px solid rgba(0,0,0,0.1)',
  },
  resultItem: {
    fontSize: '18px',
    lineHeight: '1.6',
    margin: '10px 0',
    textAlign: 'center',
  },
};

export default GuessGame;