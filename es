-- [[ Blox Fruits Katakuri Tracker & GUI ]] --
local Players = game:GetService("Players")
local LocalPlayer = Players.LocalPlayer
local CoreGui = game:GetService("CoreGui")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- 1. Tạo Giao Diện (GUI) hiển thị
local function CreateGUI()
    -- Xóa GUI cũ nếu đã tồn tại tránh trùng lặp
    if CoreGui:FindFirstChild("KataTrackerGui") then
        CoreGui.KataTrackerGui:Destroy()
    end

    local screenGui = Instance.new("ScreenGui")
    screenGui.Name = "KataTrackerGui"
    screenGui.ResetOnSpawn = false
    screenGui.Parent = CoreGui

    -- Khung chính
    local frame = Instance.new("Frame")
    frame.Size = UDim2.new(0, 250, 0, 70)
    frame.Position = UDim2.new(0.5, -125, 0.1, 0) -- Giữa màn hình phía trên
    frame.BackgroundColor3 = Color3.fromRGB(30, 30, 35)
    frame.BackgroundTransparency = 0.2
    frame.BorderSizePixel = 0
    frame.Active = true
    frame.Draggable = true -- Bạn có thể giữ chuột để di chuyển khung này
    frame.Parent = screenGui

    -- Bo góc khung
    local corner = Instance.new("UICorner")
    corner.CornerRadius = UDim.new(0, 8)
    corner.Parent = frame

    -- Tiêu đề
    local titleLabel = Instance.new("TextLabel")
    titleLabel.Size = UDim2.new(1, 0, 0.4, 0)
    titleLabel.Position = UDim2.new(0, 0, 0, 0)
    titleLabel.BackgroundTransparency = 1
    titleLabel.Text = "KATAKURI TRACKER"
    titleLabel.TextColor3 = Color3.fromRGB(255, 170, 0) -- Màu vàng cam
    titleLabel.TextSize = 14
    titleLabel.Font = Enum.Font.SourceSansBold
    titleLabel.Parent = frame

    -- Dòng hiển thị số lượng quái
    local countLabel = Instance.new("TextLabel")
    countLabel.Size = UDim2.new(1, 0, 0.6, 0)
    countLabel.Position = UDim2.new(0, 0, 0.4, 0)
    countLabel.BackgroundTransparency = 1
    countLabel.Text = "Đang kiểm tra..."
    countLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
    countLabel.TextSize = 18
    countLabel.Font = Enum.Font.SourceSansBold
    countLabel.Parent = frame

    return countLabel
end

local displayLabel = CreateGUI()

-- 2. Logic kiểm tra số lượng quái từ hệ thống của game
task.spawn(function()
    while task.wait(1) do
        pcall(function()
            -- Blox Fruits lưu số lượng quái thông qua Remote hoặc Value trong ReplicatedStorage
            -- Thường nằm trong các Value được cập nhật liên tục từ server
            local cakePrinceData = ReplicatedStorage:FindFirstChild("CakePrince") or ReplicatedStorage:FindFirstChild("CakePrinceCount")
            
            -- Cách check phổ biến qua hệ thống Quest/Event của Blox Fruits (Sea 3)
            local enemiesKilled = 0
            if ReplicatedStorage:FindFirstChild("Remotes") and ReplicatedStorage.Remotes:FindFirstChild("CommF_") then
                -- Gọi hàm ẩn của game để lấy dữ liệu chính xác từ Server
                enemiesKilled = ReplicatedStorage.Remotes.CommF_:InvokeServer("GetCakePrinceCount") or 0
            end

            -- Nếu cách trên lỗi hoặc bằng 0, check thử thuộc tính trong workspace/storage
            if enemiesKilled == 0 and game:GetService("ReplicatedStorage"):FindFirstChild("KatakuriCounter") then
                enemiesKilled = game:GetService("ReplicatedStorage").KatakuriCounter.Value
            end

            -- Tính toán số lượng còn lại (Cần giết tổng cộng 500 quái)
            local totalRequired = 500
            local remaining = totalRequired - enemiesKilled

            if remaining <= 0 then
                displayLabel.Text = "Katakuri ĐÃ XUẤT HIỆN!"
                displayLabel.TextColor3 = Color3.fromRGB(0, 255, 0) -- Màu xanh lá
            else
                displayLabel.Text = string.format("Quái còn lại: %d / %d", remaining, totalRequired)
                displayLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
            end
        end)
    end
end)

