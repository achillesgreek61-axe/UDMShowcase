<<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Feedback</title>

    <link rel="stylesheet" href="feedback.css" />
    <link rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" />
</head>

<body>

<div class="overlay"></div>
<div class="header">
    <img src="udm logo.webp.jpg" alt="UDM Logo" class="header-logo">
    <span>UNIVERSIDAD DE MANILA</span>
</div>


<div class="navbar">
    <ul>
        <li><a href="index.html">Homepage</a></li>
        <li><a href="History.html">About</a></li>
        <li><a href="College.html">Colleges</a></li>
        <li><a href="faculty.html">Faculty</a></li>
        <li><a href="announcement.html">Announcement</a></li>
    </ul>
</div>


<div class="contact-box">
    <h1 class="form-title">FEEDBACK</h1>

    <form action="insert.php" method="POST" onsubmit="return validateForm()">

        <div class="input-group">
            <i class="fas fa-user"></i>
            <input type="text" id="name" name="name" placeholder=" " required />
            <label for="name">Your Name</label>
        </div>

        <p id="nameError" class="error" style="display:none;">
            Name must contain letters only.
        </p>

        <div class="input-group">
            <i class="fas fa-comment"></i>
            <input type="text" id="ycomment" name="ycomment" placeholder=" " required />
            <label for="ycomment">Your Feedback</label>
        </div>

        <div class="input-group">
            <i class="fas fa-envelope"></i>
            <input type="email" id="email" name="email" placeholder=" " required />
            <label for="email">Your Email</label>
        </div>

        <button type="submit" class="btn">Submit</button>
    </form>
</div>

<script src="feedback.js"></script>
</body>
</html>