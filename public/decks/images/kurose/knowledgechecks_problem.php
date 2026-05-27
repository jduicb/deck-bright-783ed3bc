<!DOCTYPE HTML>
<html>
  <head>
    <title>Computer Networking 9E</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://stackpath.bootstrapcdn.com/bootswatch/4.5.0/lux/bootstrap.min.css" rel="stylesheet" type="text/css"/>
    <link href="custom.css" rel="stylesheet" type="text/css"/>
    <script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>

    <style>
	aside { display: none !important;}
</style>
  </head>
  <body>
    <!-- Required scripts for bootstrap to function -->
    <script type="text/javascript" src="https://code.jquery.com/jquery-3.5.1.min.js"></script>
    <script type="text/javascript" src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.0/js/bootstrap.bundle.min.js"></script>
    <script type="text/javascript" src="script.js"></script>
    <!-- This is the navbar -->
    	<div id='navbar' class="container fixed-top">
		<nav class="navbar navbar-expand-lg mx-auto mt-0 navbar-light py-0 bg-danger">
			<button class="navbar-toggler mb-0" type="button" data-toggle="collapse" data-target="#navbar-toggle" aria-label="toggle">
				<span class="navbar-toggler-icon"></span>
			</button>
			<div class="collapse navbar-collapse" id="navbar-toggle">
				<ul class="navbar-nav w-100">
					<li class="nav-item">
						<a href="../index.php" class="btn btn-outline-primary mt-1 mb-1 ml-2">Home</a>
					</li>
					<li class="nav-item">
						<a href="../about.php" class="btn btn-outline-primary mt-1 mb-1 ml-2">About</a>
					</li>
					<li class="nav-item dropdown">
						<a href="#" id='navbarDropdown1' role='button' class="nav-link btn btn-outline-primary dropdown-toggle mt-1 mb-1 ml-2" data-toggle='dropdown'>
							Resources (for everyone)
						</a>
						<div class='dropdown-menu' aria-labelledby='navbarDropdown1'>
							<a class='dropdown-item' href='../lectures.php'>Online Lectures</a>
							<a class='dropdown-item' href='../ppt.php'>Powerpoint</a>
							<a class='dropdown-item' href='../wireshark.php'>Wireshark Labs</a>
							<a class='dropdown-item' href='../knowledgechecks/'>Knowledge Checks</a>
							<a class='dropdown-item' href='../interactive/'>Interactive End-of-Chapter Problems</a>
							<a class='dropdown-item' href='../animations.php'>Interactive Animations</a>
							<a class='dropdown-item' href='../retired.php'>"Retired" material</a>
						</div>
					</li>
					<li class="nav-item">

						<a href="../instructor.php" class="btn btn-outline-primary mt-1 mb-1 ml-2">Instructor Resources</a>


					</li>
					<li class="nav-item dropdown">
						<a href="#" id='navbarDropdown2' role='button' class="nav-link btn btn-outline-primary dropdown-toggle mt-1 mb-1 ml-2" data-toggle='dropdown'>
							More
						</a>
						<div class='dropdown-menu' aria-labelledby='navbarDropdown2'>
							<a class='dropdown-item' href='../authors.php'>Authors</a>
							<a class='dropdown-item' href='../contact.php'>Contact</a>
							<a class='dropdown-item' href='../publisher.php'>Publisher's Page</a>
						</div>
					</li>
				</ul>
			</div>
		</nav>
		<img src='header_graphic_book_9E_1.jpg' class='img-fluid'/>
	</div>
	<div class='d-none d-lg-block'>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
	</div>
	<div class='d-block d-lg-none'>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
		<br/>
	</div>    <!-- All content / each problem goes in here -->
    <div class="container jumbotron" id="maincontainer">
    <script>
      $(document).ready(function() {
        $('#question1').removeClass('d-none');
      });
    </script><div id='question1' class='text-center d-none'>
  <h2 class='text-left'>What is the Internet?&nbsp;</h2>
  <br/>
  <br/>
  <div class='text-left'>
     Which of the following descriptions below correspond to a <em>"nuts-and-bolts"</em> view of the Internet? Select one or more of the answers below that are correct. [Hint: more than one of answers below are correct].</p>
  </div>
  <hr>
  <form>
  <input type='hidden' id='type1' value='multichoice'><br/><div class='btn-group-vertical'>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-1-0' name='mc-1' data-ans='0'>
        <label class='form-check-label text-left' for='mc-1-0'>
          <p>A place I go for information, entertainment, and to communicate with people.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-1-1' name='mc-1' data-ans='1'>
        <label class='form-check-label text-left' for='mc-1-1'>
          <p>A collection of billions of computing devices, and packet switches interconnected by links.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-1-2' name='mc-1' data-ans='0'>
        <label class='form-check-label text-left' for='mc-1-2'>
          <p>A platform for building network applications.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-1-3' name='mc-1' data-ans='1'>
        <label class='form-check-label text-left' for='mc-1-3'>
          <p>A collection of hardware and software components executing protocols that define the format and the order of messages exchanged between two or more communicating entities, as well as the actions taken on the transmission and/or receipt of a message or other event.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-1-4' name='mc-1' data-ans='1'>
        <label class='form-check-label text-left' for='mc-1-4'>
          <p>A "network of networks".</p>
        </label>
      </div></div>  <br/>
  <p id='spacing1'>&nbsp;</p>
  <p id='correct1' class='text-success d-none'>That's Correct!</p>
  <p id='incorrect1' class='text-danger d-none'>That's Incorrect. Try Again</p>
  <div class='form-group'><button type='button' id='c1' class='btn btn-outline-success mt-n2 check-answer'>Check</button><button type='button' id='ret1' class='btn btn-outline-warning mt-n2 retry-q d-none'>Retry</button><button type='button' id='f1' class='btn-primary ml-2 btn-small btn-forward'>&nbsp;&nbsp;&#8594;&nbsp;&nbsp;</button>    </div>
    <span class='float-right'>1/3</span>
  </form>
</div><div id='question2' class='text-center d-none'>
  <h2 class='text-left'>What is the Internet (2)?&nbsp;</h2>
  <br/>
  <br/>
  <div class='text-left'>
     Which of the following descriptions below correspond to a <em>"services"</em> view of the Internet? Select one or more of the answers below below that are correct below that are correct.&nbsp; [Hint: more than one of answers below are correct].</p>
  </div>
  <hr>
  <form>
  <input type='hidden' id='type2' value='multichoice'><br/><div class='btn-group-vertical'>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-2-0' name='mc-2' data-ans='0'>
        <label class='form-check-label text-left' for='mc-2-0'>
          <p>A "network of networks".</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-2-1' name='mc-2' data-ans='0'>
        <label class='form-check-label text-left' for='mc-2-1'>
          <p>A collection of billions of computing devices, and packet switches interconnected by links.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-2-2' name='mc-2' data-ans='0'>
        <label class='form-check-label text-left' for='mc-2-2'>
          <p>A collection of hardware and software components executing protocols that define the format and the order of messages exchanged between two or more communicating entities, as well as the actions taken on the transmission and/or receipt of a message or other event.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-2-3' name='mc-2' data-ans='1'>
        <label class='form-check-label text-left' for='mc-2-3'>
          <p>A place I go for information, entertainment, and to communicate with people.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-2-4' name='mc-2' data-ans='1'>
        <label class='form-check-label text-left' for='mc-2-4'>
          <p>A platform for building network applications.</p>
        </label>
      </div></div>  <br/>
  <p id='spacing2'>&nbsp;</p>
  <p id='correct2' class='text-success d-none'>That's Correct!</p>
  <p id='incorrect2' class='text-danger d-none'>That's Incorrect. Try Again</p>
  <div class='form-group'><button type='button' id='b2' class='btn-primary mr-2 btn-small btn-back'>&nbsp;&nbsp;&#8592;&nbsp;&nbsp;</button><button type='button' id='c2' class='btn btn-outline-success mt-n2 check-answer'>Check</button><button type='button' id='ret2' class='btn btn-outline-warning mt-n2 retry-q d-none'>Retry</button><button type='button' id='f2' class='btn-primary ml-2 btn-small btn-forward'>&nbsp;&nbsp;&#8594;&nbsp;&nbsp;</button>    </div>
    <span class='float-right'>2/3</span>
  </form>
</div><div id='question3' class='text-center d-none'>
  <h2 class='text-left'>What is a protocol?</h2>
  <br/>
  <br/>
  <div class='text-left'>
     Which of the following human scenarios involve a protocol (recall: "Protocols define the format, order of messages sent and received among network entities, and actions taken on message transmission, receipt")? Select one or more answers below that are correct. Hint: more than one of answers below are correct.</p>
  </div>
  <hr>
  <form>
  <input type='hidden' id='type3' value='multichoice'><br/><div class='btn-group-vertical'>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-3-0' name='mc-3' data-ans='1'>
        <label class='form-check-label text-left' for='mc-3-0'>
          <p>A student raising her/his hand to ask a really insightful question, followed by the teaching acknowledging the student, listening carefully to the question, and responding with a clear, insightful answer.&nbsp; And then thanking the student for the question, since teachers <em>love</em> to get questions.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-3-1' name='mc-3' data-ans='0'>
        <label class='form-check-label text-left' for='mc-3-1'>
          <p>A person sleeping.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-3-2' name='mc-3' data-ans='1'>
        <label class='form-check-label text-left' for='mc-3-2'>
          <p>One person asking, and getting, the time to/from another person.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-3-3' name='mc-3' data-ans='0'>
        <label class='form-check-label text-left' for='mc-3-3'>
          <p>A person reading a book.</p>
        </label>
      </div>      <div class='form-check'>
        <input type='checkbox' class='form-check-input' id='mc-3-4' name='mc-3' data-ans='1'>
        <label class='form-check-label text-left' for='mc-3-4'>
          <p>Two people introducing themselves to each other.</p>
        </label>
      </div></div>  <br/>
  <p id='spacing3'>&nbsp;</p>
  <p id='correct3' class='text-success d-none'>That's Correct!</p>
  <p id='incorrect3' class='text-danger d-none'>That's Incorrect. Try Again</p>
  <div class='form-group'><button type='button' id='b3' class='btn-primary mr-2 btn-small btn-back'>&nbsp;&nbsp;&#8592;&nbsp;&nbsp;</button><button type='button' id='c3' class='btn btn-outline-success mt-n2 check-answer'>Check</button><button type='button' id='ret3' class='btn btn-outline-warning mt-n2 retry-q d-none'>Retry</button>    </div>
    <span class='float-right'>3/3</span>
  </form>
</div><!-- End of the main container that holds the problem -->
</div>
<!-- This container holds the copyright and contact info -->
<div class="container">
	We greatly appreciate the work of John Broderick (UMass '21) in helping to develop these knowledge checks.<br>
 Copyright © 2010-2025 J.F. Kurose, K.W. Ross<br>Comments welcome and appreciated: kurose@cs.umass.edu
</div>
</body>

</html>