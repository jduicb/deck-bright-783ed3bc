<!DOCTYPE HTML>
<html>

  

  <head>
    <title>Interactive Problems, Computer Networking: A Top Down Approach</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://stackpath.bootstrapcdn.com/bootswatch/4.5.0/lux/bootstrap.min.css" rel="stylesheet" type="text/css"/>
    <link href="custom.css" rel="stylesheet" type="text/css"/>
  </head>

  <body>
    <!-- Required scripts for bootstrap to function -->
    <script type="text/javascript" src="https://code.jquery.com/jquery-3.5.1.min.js"></script>
    <script type="text/javascript" src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.0/js/bootstrap.bundle.min.js"></script>
    <script type="text/javascript" src="questions.js"></script>
    <!-- This is the navbar -->
    	<div class="container fixed-top">
		<nav class="navbar navbar-expand-lg mx-auto mt-2 navbar-light py-2 bg-danger">
			<button class="navbar-toggler mb-1" type="button" data-toggle="collapse" data-target="#navbar-toggle" aria-label="toggle">
				<span class="navbar-toggler-icon"></span>
			</button>
			<div class="collapse navbar-collapse" id="navbar-toggle">
				<ul class="navbar-nav w-100 nav-fill justify-content-center">
					<li class="nav-item">
						<a href="index.php" class="btn btn-outline-primary mt-1 mb-1">Problem Solving Home</a>
					</li>
					<li class="nav-item">
						<a class="btn btn-outline-primary mt-1 mb-1" href="/kurose_ross/interactive/aloha.php">Another Problem Like This</a>
					</li>
					<li class="nav-item">
						<button class="btn btn-outline-primary mt-1" id="show-questions">Show Questions</button>
					</li>
					<li class="nav-item">
						<button class="btn btn-outline-primary mt-1" id="show-solution">Show Solution</button>
					</li>
				</ul>
			</div>
		</nav>
	</div>
	<div class='d-none d-lg-block'>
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
	</div>    <!--This container holds the basic information that's on every problem -->
    <div class="container">
      <h1 class="text-dark-red">Interactive end-of-chapter exercises</h1>
      <hr>
      <!-- <div class="row"> -->
        <!--Classes define how to render the paragraphs and image based on window size -->
        <!-- <div class="col-lg-9 col-md-7 col-sm-6 col-6 mt-5"> -->
                    <!-- <p class="larger-fontsize">Supplement to <a href="https://www.pearson.com/us/higher-education/program/Kurose-Computer-Networking-RENTAL-EDITION-8th-Edition/PGM2877610.html">Computer Networking: A Top Down Approach 8th Edition</a></p>
          <br/>
          <p class="large-fontsize"><em>&quot;Tell me and I forget. Show me and I remember. Involve me and I understand.&quot; Chinese proverb</em></p>
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6 col-6">
          <img src="8E_cover_small.jpg" class="img-fluid mt-5 mt-sm-2 mt-md-1" alt="Textbook Cover">
        </div>
      </div> -->
    </div>
    <!-- <br/> -->
    <!-- All content / each problem goes in here -->
    <div class="container jumbotron" id="maincontainer">
	<h3>Random Access Protocols: Aloha</h3>
	<p>
	Assume that there are 2 active nodes, each of which has an infinite supply of frames
	they want to transmit, and these frames have a constant size of L bits. If two
	or more frames collide, then all nodes will detect the collision.
	<br/>
	<br/>
	There are two versions of the Aloha protocol: Slotted and Pure. In this problem
	we will be looking at the efficiency of these two variations. In the case of
	Slotted Aloha, frames will be sent only at the beginning of a time slot, frames
	take an entire time slot to send, and the clocks of all nodes are synchronized.
	<br/>
	<br/>
	Please round all answers to 2 decimal places.
	</p>
	<hr><input id='Purejson' type='hidden' value='eyJxdWVzdGlvbnMiOlt7InR5cGUiOiJudW1iZXIiLCJxdWVzdGlvbiI6IkdpdmVuIGEgcHJvYmFiaWxpdHkgb2YgdHJhbnNtaXNzaW9uIHAgPSAwLjM2LCB3aGF0IGlzIHRoZSBtYXhpbXVtIGVmZmljaWVuY3k/IiwiYW5zd2VyIjowLjI5LCJoaW50IjoiU2VlIHNlY3Rpb24gNi4zLjIgaW4gdGhlIHRleHQgZm9yIG1vcmUgaW5mb3JtYXRpb24gb24gaG93IHRvIGNhbGN1bGF0ZSB0aGUgZWZmaWNpZW5jeSBvZiB0aGUgYWxvaGEgcHJvdG9jb2wiLCJzb2x1dGlvbiI6MC4yOX0seyJ0eXBlIjoibnVtYmVyIiwicXVlc3Rpb24iOiJHaXZlbiBhIHByb2JhYmlsaXR5IG9mIHRyYW5zbWlzc2lvbiBwID0gMC43NSwgd2hhdCBpcyB0aGUgbWF4aW11bSBlZmZpY2llbmN5PyIsImFuc3dlciI6MC4wOSwiaGludCI6IlNlZSBzZWN0aW9uIDYuMy4yIGluIHRoZSB0ZXh0IGZvciBtb3JlIGluZm9ybWF0aW9uIG9uIGhvdyB0byBjYWxjdWxhdGUgdGhlIGVmZmljaWVuY3kgb2YgdGhlIGFsb2hhIHByb3RvY29sIiwic29sdXRpb24iOjAuMDl9XSwic29sdXRpb24iOiJcdDEuIFRoZSBlZmZpY2llbmN5IGdpdmVuIHAgPSAwLjM2IGlzOiBOcCgxIC0gcCleMihOIC0gMSkgPSAyICogMC4zNiAqICgxIC0gMC4zNileMigyIC0gMSkgPSAwLjI5IG9yIDI5JSBlZmZpY2llbmN5LlxuXHQ8YnJcLz5cblx0PGJyXC8+XG5cdDIuIFRoZSBlZmZpY2llbmN5IGdpdmVuIHAgPSAwLjc1IGlzOiBOcCgxIC0gcCleMihOIC0gMSkgPSAyICogMC43NSAqICgxIC0gMC43NSleMigyIC0gMSkgPSAwLjA5IG9yIDklIGVmZmljaWVuY3kuXG5cdDxiclwvPiIsInF1ZXN0aW9uX2xpc3QiOlsiR2l2ZW4gYSBwcm9iYWJpbGl0eSBvZiB0cmFuc21pc3Npb24gcCA9IDAuMzYsIHdoYXQgaXMgdGhlIG1heGltdW0gZWZmaWNpZW5jeT8iLCJHaXZlbiBhIHByb2JhYmlsaXR5IG9mIHRyYW5zbWlzc2lvbiBwID0gMC43NSwgd2hhdCBpcyB0aGUgbWF4aW11bSBlZmZpY2llbmN5PyJdfQ=='/><input id='Slottedjson' type='hidden' value='eyJxdWVzdGlvbnMiOlt7InR5cGUiOiJudW1iZXIiLCJxdWVzdGlvbiI6IkdpdmVuIGEgcHJvYmFiaWxpdHkgb2YgdHJhbnNtaXNzaW9uIHAgPSAwLjM2LCB3aGF0IGlzIHRoZSBtYXhpbXVtIGVmZmljaWVuY3k/IiwiYW5zd2VyIjowLjQ2LCJoaW50IjoiU2VlIHNlY3Rpb24gNi4zLjIgaW4gdGhlIHRleHQgZm9yIG1vcmUgaW5mb3JtYXRpb24gb24gaG93IHRvIGNhbGN1bGF0ZSB0aGUgZWZmaWNpZW5jeSBvZiB0aGUgYWxvaGEgcHJvdG9jb2wiLCJzb2x1dGlvbiI6MC40Nn0seyJ0eXBlIjoibnVtYmVyIiwicXVlc3Rpb24iOiJHaXZlbiBhIHByb2JhYmlsaXR5IG9mIHRyYW5zbWlzc2lvbiBwID0gMC43NSwgd2hhdCBpcyB0aGUgbWF4aW11bSBlZmZpY2llbmN5PyIsImFuc3dlciI6MC4zOCwiaGludCI6IlNlZSBzZWN0aW9uIDYuMy4yIGluIHRoZSB0ZXh0IGZvciBtb3JlIGluZm9ybWF0aW9uIG9uIGhvdyB0byBjYWxjdWxhdGUgdGhlIGVmZmljaWVuY3kgb2YgdGhlIGFsb2hhIHByb3RvY29sIiwic29sdXRpb24iOjAuMzh9XSwic29sdXRpb24iOiJcdDEuIFRoZSBlZmZpY2llbmN5IGdpdmVuIHAgPSAwLjM2IGlzOiBOcCgxIC0gcCleKE4gLSAxKSA9IDIgKiAwLjM2ICogKDEgLSAwLjM2KV4oMiAtIDEpID0gMC40NiBvciA0NiUgZWZmaWNpZW5jeS5cblx0PGJyXC8+XG5cdDxiclwvPlxuXHQyLiBUaGUgZWZmaWNpZW5jeSBnaXZlbiBwID0gMC43NSBpczogTnAoMSAtIHApXihOIC0gMSkgPSAyICogMC43NSAqICgxIC0gMC43NSleKDIgLSAxKSA9IDAuMzggb3IgMzglIGVmZmljaWVuY3kuXG5cdDxiclwvPiIsInF1ZXN0aW9uX2xpc3QiOlsiR2l2ZW4gYSBwcm9iYWJpbGl0eSBvZiB0cmFuc21pc3Npb24gcCA9IDAuMzYsIHdoYXQgaXMgdGhlIG1heGltdW0gZWZmaWNpZW5jeT8iLCJHaXZlbiBhIHByb2JhYmlsaXR5IG9mIHRyYW5zbWlzc2lvbiBwID0gMC43NSwgd2hhdCBpcyB0aGUgbWF4aW11bSBlZmZpY2llbmN5PyJdfQ=='/>	<script type='text/javascript'>
		$(document).on('click', '#chooseQsubmit', function() {
			var choice = $('#chooseQ').val();
			var json = $('#' + choice + 'json').val();
			if(json == null) {
				console.log('json null');
				return;
			}
			//console.log(json);
			var xmlhttp = new XMLHttpRequest();
			xmlhttp.open("POST", "aloha.php");
			xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
			xmlhttp.onreadystatechange = function() {
				if(this.readyState == 4 && this.status == 200) {
					//console.log('updated');
					$('#problem').html(this.responseText);
					$('#problem').removeClass('d-none');
					$('#selector').addClass('d-none');
					$('#chooseQback').removeClass('d-none');
					$('#show-solution').text("Show Solution");
					$('#show-questions').text("Show Questions");
					//console.log(this.responseText);
					$(function () { // reload popovers
					  $('[data-toggle="popover"]').popover();
					});
					$(document).ready(function() { //reload answer with 'enter'
						var form_count = document.getElementsByTagName("form").length;
						$("form").on("keypress", function(e) {
					  	if (e.keyCode == 13) { // if the key is the ENTER key
								for(var i = 1; i <= form_count; i++) { // iterate through each question
									if(!$('#question' + i).hasClass("d-none")) { // if it's the active question
										$('#q' + i + 'submit').click(); // 'click' the submit button for the user
										break;
									}
								}

					    	return false; // we don't want the default behavior, which will submit the form to the server
					    }
					  });
					});
				}
			};
			xmlhttp.send("json="+json);
		});

		$(document).on('click', '#chooseQback', function() {
			$('#chooseQback').addClass('d-none');
			$('#problem').html('');
			$('#problem').addClass('d-none');
			$('#selector').removeClass('d-none');
			$('#show-solution').text("Show Solution");
			$('#show-questions').text("Show Questions");
		});
	</script>	<div id='problem' class='d-none'>
	</div>
	<div id='selector' class="row">
		<div class="col-9 col-md-6 col-s-6 col-lg-4">
			<label for="chooseQ">Select Aloha Protocol</label>
			<select id="chooseQ" class="form-control"><option>Pure</option><option>Slotted</option>			</select>
			<button type="button" id="chooseQsubmit" class="btn btn-outline-info mt-2">Select</button>
		</div>
	</div>
	<button type="button" id="chooseQback" class="btn btn-outline-info ml-2 mt-1 d-none">Change Aloha Protocol</button><!-- End of the main container that holds the problem -->
</div>
<!-- This container holds the copyright and contact info -->

  <p>We greatly appreciate the work of John Broderick (UMass '21) in helping to develop these interactive problems.</p>
  <p> Copyright © 2010-2025 J.F. Kurose, K.W. Ross<br />Comments welcome and appreciated: kurose@cs.umass.edu<br></p>
</div>

</body>

</html>