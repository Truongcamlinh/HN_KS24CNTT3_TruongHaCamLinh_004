import BookOutlinedIcon from '@mui/icons-material/BookOutlined';

function Header() {
    return (
        <div className='bg-[#212529] flex flex-col items-center justify-content p-[20px]'>
            <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 0, color:"white" }}>
                <span style={{ marginRight: 8,}} className='flex items-center gap-[8px]'><BookOutlinedIcon fontSize='large'/> Quản lý sách</span>
            </h1>
            <div style={{  color:"white" , fontSize: 15 }}>
                Quản lý, chỉnh sửa và cập nhật danh sách sách trong hệ thống.
            </div>
        </div>
    )
}

export default Header
