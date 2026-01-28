import React, { useState, useEffect } from 'react';
import { Card, Input, Button, List, Checkbox, Typography, Popconfirm, message } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, SaveOutlined } from '@ant-design/icons';

const { Text } = Typography;

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

const TodoApp: React.FC = () => {
  // 1. Khởi tạo State an toàn (Đọc từ localStorage)
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);

  // Load dữ liệu khi trang vừa mở
  useEffect(() => {
    const saved = localStorage.getItem('todo_storage_v2');
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (e) {
        console.error("Dữ liệu cũ bị lỗi, đang làm mới...");
        setTodos([]);
      }
    }
  }, []);

  // Lưu dữ liệu mỗi khi 'todos' thay đổi
  useEffect(() => {
    localStorage.setItem('todo_storage_v2', JSON.stringify(todos));
  }, [todos]);

  // HÀM LƯU (Thêm & Sửa)
  const handleSave = () => {
    const val = inputValue.trim();
    if (!val) {
      message.warning('Vui lòng nhập nội dung!');
      return;
    }

    if (editingId !== null) {
      // Logic Sửa
      setTodos(todos.map(t => t.id === editingId ? { ...t, text: val } : t));
      setEditingId(null);
      message.success('Đã sửa công việc!');
    } else {
      // Logic Thêm
      const newTodo = { id: Date.now(), text: val, completed: false };
      setTodos([newTodo, ...todos]);
      message.success('Đã thêm việc mới!');
    }
    setInputValue('');
  };

  // HÀM XÓA
  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
    message.error('Đã xóa công việc!');
  };

  // HÀM ĐỔI TRẠNG THÁI (Xong/Chưa xong)
  const toggleComplete = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div style={{ padding: '30px', maxWidth: '800px', margin: '0 auto' }}>
      <Card 
        title={<b style={{fontSize: '20px'}}>📝 TodoList</b>} 
        bordered={false}
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: '12px' }}
      >
        {/* Khu vực Nhập liệu - Thay thế Space.Compact bằng div flex để tránh lỗi */}
        <div style={{ display: 'flex', marginBottom: '25px', gap: '0' }}>
          <Input 
            size="large"
            placeholder="Bạn cần làm gì hôm nay?" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onPressEnter={handleSave}
            style={{ borderRadius: '8px 0 0 8px', borderRight: 'none' }}
          />
          <Button 
            type="primary" 
            size="large" 
            onClick={handleSave}
            style={{ borderRadius: '0 8px 8px 0', width: '100px', fontWeight: 'bold' }}
          >
            {editingId !== null ? <SaveOutlined /> : <PlusOutlined />}
            {editingId !== null ? ' LƯU' : ' THÊM'}
          </Button>
        </div>

        {/* Danh sách hiển thị */}
        <List
          bordered
          dataSource={todos}
          locale={{ emptyText: 'Danh sách đang trống...' }}
          renderItem={(item) => (
            <List.Item
              style={{ padding: '12px 20px' }}
              actions={[
                <Button 
                  type="text" 
                  icon={<EditOutlined style={{color: '#1890ff'}} />} 
                  onClick={() => { setEditingId(item.id); setInputValue(item.text); }}
                >
                  Sửa
                </Button>,
                <Popconfirm 
                  title="Bạn có chắc chắn muốn xóa?" 
                  onConfirm={() => deleteTodo(item.id)}
                  okText="Xóa"
                  cancelText="Hủy"
                >
                  <Button type="text" danger icon={<DeleteOutlined />}>
                    Xóa
                  </Button>
                </Popconfirm>
              ]}
            >
              <Checkbox 
                checked={item.completed} 
                onChange={() => toggleComplete(item.id)}
              >
                <Text 
                  delete={item.completed} 
                  style={{ 
                    fontSize: '16px', 
                    color: item.completed ? '#bfbfbf' : '#262626' 
                  }}
                >
                  {item.text}
                </Text>
              </Checkbox>
            </List.Item>
          )}
        />

        {todos.length > 0 && (
          <div style={{ marginTop: '20px', textAlign: 'right', color: '#8c8c8c' }}>
            Tổng số: {todos.length} việc
          </div>
        )}
      </Card>
    </div>
  );
};

export default TodoApp;