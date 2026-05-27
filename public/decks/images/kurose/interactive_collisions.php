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
						<a class="btn btn-outline-primary mt-1 mb-1" href="/kurose_ross/interactive/collisions.php">Another Problem Like This</a>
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
	<h3>Multiple Access Protocols: Collisions</h3>
	<p>
	Consider the figure below, which shows the arrival of 6 messages
	for transmission at different multiple access wireless nodes at times <br/>
	t = <0.5, 1.5, 2.5, 3.2, 4.4, 4.9> and each transmission requires exactly one time unit.
	</p>
	<div class="text-center"><img src="data:image/png;base64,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+jxfXgvx6bjuuuvuCiHEO3bsuDFdbc6YMePiEEK8ffv2W6ZMmfKTVLFy5cpedWmrtLQ0t1u3bm+GEOItW7Ysmzhx4m2LFy8+cerUqeN79OixZn/uVs6dO3dUU/8uhRBffKS9wXQPiukexKZNm3bV/gOhygEDBiybN2/eqOeff/7rY8eOfbhly5ZlIYR4QUFBYVO/MUI0VTTmgmTdunVdLrjggseSFyP333//5fVtx4JEiANHaWlpblZW1t4QQvyBBx64NB1tDh8+/NkQQmXv3r1XTJky5SezZ88+75ZbbvlZ0gcBlQsXLjy1rv1LmtvjEydOjC9evDg+derUeI8ePeIWKOJgj8bI4ZEjRz4ZQqg844wznp05c+ZF//M//zN46tSp44888shNiZx75ZVXBta1f4oMQtQvGqN4mByzZs26sPqJbXfccccNdX2+vBbis/G1r33tjyGE+Nlnn/14utq85pprfhVCiJ933nlzPm9bV1555bREbj711FMjkrdt3ry5Q6LGddVVV01r6t+lEOKLj7Q3mO5BMZ2D2IYNGzq2atWqLIQQP/HEExdX3/7DH/7w3sRrbd26tV1TvzlCNEU0xoKkoqIiduONN05J5F9yLF++vF992rIgEaL2+NOf/jSsoTlWU9x1113Xp8qriRMn3pZ4rXvuuWd8XdpKmtvjTz31VDzZ5s2b4y1btoxboIiDORojhx988MFxf/nLXwZXf/yWW275WeK1Hn300W/VpS1FBiHqH41RPEzEihUreufm5u4IIcRPPvnkj4+zn3/++a/XtQ15LcQnMW/evFEzZsy4OC8vrySEED/zzDOfnjFjxsUzZsy4eOnSpQM+T9tDhw59KYQQnzx58oTP087mzZs7JNbX48aNeyjVPr169VoVQoiPHDnyyab+nQohvvhI241858+fP2rXrl15r7766sAQQqisrIw98sgjF4cQQu/evd8YMmRIva+Tv2XLlg4PP/zw5SGEMG7cuN+dc845zyVvP/roo7d17969uKioqO8777zTpbb2fvnLX960b9++3Ozs7D0zZ868pPr2U0455aXp06f/KIQQe+edd7occcQRH9S3z5DpCgsLB4cQwsCBA19NV5vTpk0bf/fdd0/Mysra953vfOd3lZWVrebOnXtRq1atygsKClbXp62bbrrpruLi4h4hhKp58+aNTowLw4YNe2XMmDGzjznmmPWVlZW5ixYtOmP06NFPpetngExQXFzcZfHixcMWLVp0RuKxwsLCwatXr+6blZUVvv3tb/+hvtfdT/jJT35yT6rHu3btuj7xdevWrffV1k61uT2cc845n9p+9NFHh+7du4eioqJQl7kdoqQxc/iKK674XarHDznkkJ2Jrzt37vxObe2k+/gcoq4x1snJSkpK8i644IJ55eXlbYcPHx7OOuussHjx4hBCqBo0aFCdjuflNXzirbfe6jp69Oh5Iema+wsXLjx74cKFZ4cQwhVXXPHvQ4YM+WFD23/99dcHhPD519sPP/zw5fv27csNIVTdcMMNd6faJycnZ08IH407n+e1gMyUlsRvrEExnYPYnj17Yr/73e/GhRDCeeed98Sxxx67oaa29rfXqr79hUzWmAuS0tLSQ0eNGjX/9ttvn9S/f/839l8mJPTt23d1fW4GZkECBzZp0qTJv//978clP3bllVc+tP/LqlNPPfVPnTp12prO13z55ZcTNwarGjBgQK3jRNLcHm644YaU++Tk5IQQLFA4+HzRObxnz57YI4888r0QQsjPz3+/njmsyAC1aOziYQghfPe733103bp1vbp27RpmzZoVrr/++hBCCF27dt3Qrl27nbU8PYQgryFZ69at940ZM2Z2YWHh4MTJZhdccMH87OzsqhBCGDt27KMhhHDbbbdNnDJlyk9ray8rKyusWbOmz7HHHrth9erVvcrLy3NDCGHbtm0dnnjiibPz8vJ2H3/88W8cffTR2+rTz/nz558fQgj9+/d/vaCgoCjVPrt27coL4dO1LuDgkZYJuy6D4gcffNC2V69ea0tLS/Nra+/iiy/+/YwZM36QzkHs+eefH7579+78RH9qaKtt4muDIgeTxl6QTJky5Zbk7xP/TTBo0KDl9WnHggQObODAgYWVlZWxOXPmXBxCCD179lzdr1+/lSGE0L59+/c7deq0tSELlJr22bhxY8c5c+ZcGEIIxx133N+GDh26tLZ2k+b2UFBQkHKfXbt2hRDMxRx8vsgc3rJlS4errrrq/lWrVg0MIVT94he/+OkhhxxSa84pMkDdNdY6OfH9pEmTfr5gwYKRbdq0CY8//nho165dKCwsDCGEMHjw4DofZ8tr+ESXLl3+Pnv27O9ee+21d9977703HHnkkVvnzZv37er7LV269KuVlZW5tbXXunXr3fn5+aUhhFBYWDgw7F9zX3bZZTOTdqs66aST/vzLX/7yprocT//jH/9o+9prrw0MIYQRI0Y8V9N+mzZt6rL/Z6r1P/mA6ElLUawug+KyZcsGbN++vUMdXrPqsMMO+yDdg9iiRYtOCyGEWCy257TTTluUap8NGzZ0TfTBoMjBpLEXJMk2bNjQ6YMPPmgXQgiDBg0qrE8/LUjgwP7lX/7lNyUlJXmJguF111039corr/xt8j4NWaDU5Morr7x/7969eSGEqjvvvPPm2tqsNren3Oef//xn2LRpUwjBAoWDT2Pm8Msvvzx09uzZY/bu3Zvz5ptv9li+fPngioqKtm3atAl333331VdfffUDtbWpyAD10xjr5MQ3TzzxxNn7PwCMPfDAA2HAgAGhoqIirF27NoRQ9+NseQ2pJU5Uq+kDtFmzZn1nx44dbVNtS5abm1t+2GGH7Qzho3V3165d387Pzy/Ny8vbvXPnzrbFxcXddu/enb9kyZKvDx8+fGFhYeGgnj17Fh+ozaVLl54Q9o8ZJ5544l9T7bN27dpj9+3b1yqEEHr06PFWbf0EoietZ8IeaFAcMmTI65s2beocj8drbadz585bFyxYcHpI4yD217/+9cQQQujTp8/qms5iWrVqVUEIIRx66KEfHH744QcsdECUNOaCpLrly5cPTrRR1+uMhmBBAnWVuERXCKnn44YsUFKZMGHC5IULF44IIYTLL7/8t3W5h0a1BUrKfd58882wb99HtwawQOFg1Fg5fPfdd9/4zDPPnFd9v3HjxoWLL77493XpmyIDNEw618khhFBUVHTs9773vUfi8Xira665JowdOzaEEMKKFSvChx9+GGp6rVTkNaT22muvDQih5g/Q2rZtW962bdvy+rR50UUXzb3ooovmJj+2e/funJtvvvnOf/u3fxtfVlaWP3369B/++te/vvFA7bzxxhu9939Z1b9//5SX5lu2bNnHuT1kyJBa/3sAiJ60Fv1rGxTrcw3SdA9iifb69++/sqZ9li1bNnh/W/W65AhERboXJDW8xqAQQmjZsmV5QUFBjflYnQUJ1E0ij2u6UXZDFijV/eu//usNd91114QQQuz0009/bvr06XW6/FfS3B769++fcp9ly5Z9/LUFCgejxsrhq6+++v994xvfeKGysjK2efPmzs8+++zI9evXd7v//vtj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" style="max-width:75%;height:auto;"/></div>
	<hr><input id='Alohajson' type='hidden' value='eyJxdWVzdGlvbnMiOlt7InR5cGUiOiJzdHJpbmciLCJxdWVzdGlvbiI6IlN1cHBvc2UgYWxsIG5vZGVzIGFyZSBpbXBsZW1lbnRpbmcgdGhlIEFsb2hhIHByb3RvY29sLiBGb3IgZWFjaCBtZXNzYWdlLCBpbmRpY2F0ZSB0aGUgdGltZSBhdCB3aGljaCBlYWNoIHRyYW5zbWlzc2lvbiBiZWdpbnMuIFNlcGFyYXRlIGVhY2ggdmFsdWUgd2l0aCBhIGNvbW1hIGFuZCBubyBzcGFjZXMuIiwiYW5zd2VyIjoiMC41LDEuNSwyLjUsMy4yLDQuNCw0LjkiLCJoaW50IjoiRm9yIG1vcmUgaW5mb3JtYXRpb24gb24gdGhlIEFsb2hhIHByb3RvY29sKHMpLCBzZWUgY2hhcHRlciA2LjMuMiBpbiB0aGUgdGV4dC4iLCJzb2x1dGlvbiI6IjAuNSwxLjUsMi41LDMuMiw0LjQsNC45In0seyJ0eXBlIjoic3RyaW5nIiwicXVlc3Rpb24iOiJXaGljaCBtZXNzYWdlcyB0cmFuc21pdCBzdWNjZXNzZnVsbHk/IFdyaXRlIHlvdXIgYW5zd2VyIGFzIGEgY29tbWEgc2VwZXJhdGVkIGxpc3Qgd2l0aCBubyBzcGFjZXMgdXNpbmcgdGhlIG1lc3NhZ2VzJyBudW1iZXJzIiwiYW5zd2VyIjoiMSwyIiwiaGludCI6IkZvciBtb3JlIGluZm9ybWF0aW9uIG9uIHRoZSBBbG9oYSBwcm90b2NvbChzKSwgc2VlIGNoYXB0ZXIgNi4zLjIgaW4gdGhlIHRleHQuIiwic29sdXRpb24iOiIxLDIifV0sInNvbHV0aW9uIjoiXHQxLiBUaGUgbGlzdCBvZiB0aW1lcyBmb3IgZnJhbWUgdHJhbnNtaXNzaW9ucyBpczogMC41LDEuNSwyLjUsMy4yLDQuNCw0Ljlcblx0PGJyXC8+XG5cdDxiclwvPlxuXHQyLiBUaGUgbGlzdCBvZiBzdWNjZXNzZnVsIGZyYW1lcyBpczogMSwyXG5cdDxiclwvPiIsInF1ZXN0aW9uX2xpc3QiOlsiU3VwcG9zZSBhbGwgbm9kZXMgYXJlIGltcGxlbWVudGluZyB0aGUgQWxvaGEgcHJvdG9jb2wuIEZvciBlYWNoIG1lc3NhZ2UsIGluZGljYXRlIHRoZSB0aW1lIGF0IHdoaWNoIGVhY2ggdHJhbnNtaXNzaW9uIGJlZ2lucy4gU2VwYXJhdGUgZWFjaCB2YWx1ZSB3aXRoIGEgY29tbWEgYW5kIG5vIHNwYWNlcy4iLCJXaGljaCBtZXNzYWdlcyB0cmFuc21pdCBzdWNjZXNzZnVsbHk/IFdyaXRlIHlvdXIgYW5zd2VyIGFzIGEgY29tbWEgc2VwZXJhdGVkIGxpc3Qgd2l0aCBubyBzcGFjZXMgdXNpbmcgdGhlIG1lc3NhZ2VzJyBudW1iZXJzIl19'/><input id='Slotted-Alohajson' type='hidden' value='eyJxdWVzdGlvbnMiOlt7InR5cGUiOiJzdHJpbmciLCJxdWVzdGlvbiI6IlN1cHBvc2UgYWxsIG5vZGVzIGFyZSBpbXBsZW1lbnRpbmcgdGhlIFNsb3R0ZWQgQWxvaGEgcHJvdG9jb2wuIEZvciBlYWNoIG1lc3NhZ2UsIGluZGljYXRlIHRoZSB0aW1lIGF0IHdoaWNoIGVhY2ggdHJhbnNtaXNzaW9uIGJlZ2lucy4gU2VwYXJhdGUgZWFjaCB2YWx1ZSB3aXRoIGEgY29tbWEgYW5kIG5vIHNwYWNlcy4iLCJhbnN3ZXIiOiIxLDIsMyw0LDUsNSIsImhpbnQiOiJGb3IgbW9yZSBpbmZvcm1hdGlvbiBvbiB0aGUgQWxvaGEgcHJvdG9jb2wocyksIHNlZSBjaGFwdGVyIDYuMy4yIGluIHRoZSB0ZXh0LiIsInNvbHV0aW9uIjoiMSwyLDMsNCw1LDUifSx7InR5cGUiOiJzdHJpbmciLCJxdWVzdGlvbiI6IldoaWNoIG1lc3NhZ2VzIHRyYW5zbWl0IHN1Y2Nlc3NmdWxseT8gV3JpdGUgeW91ciBhbnN3ZXIgYXMgYSBjb21tYSBzZXBlcmF0ZWQgbGlzdCB3aXRoIG5vIHNwYWNlcyB1c2luZyB0aGUgbWVzc2FnZXMnIG51bWJlcnMiLCJhbnN3ZXIiOiIxLDIsMyw0IiwiaGludCI6IkZvciBtb3JlIGluZm9ybWF0aW9uIG9uIHRoZSBBbG9oYSBwcm90b2NvbChzKSwgc2VlIGNoYXB0ZXIgNi4zLjIgaW4gdGhlIHRleHQuIiwic29sdXRpb24iOiIxLDIsMyw0In1dLCJzb2x1dGlvbiI6Ilx0MS4gVGhlIGxpc3Qgb2YgdGltZXMgZm9yIGZyYW1lIHRyYW5zbWlzc2lvbnMgaXM6IDEsMiwzLDQsNSw1XG5cdDxiclwvPlxuXHQ8YnJcLz5cblx0Mi4gVGhlIGxpc3Qgb2Ygc3VjY2Vzc2Z1bCBmcmFtZXMgaXM6IDEsMiwzLDRcblx0PGJyXC8+IiwicXVlc3Rpb25fbGlzdCI6WyJTdXBwb3NlIGFsbCBub2RlcyBhcmUgaW1wbGVtZW50aW5nIHRoZSBTbG90dGVkIEFsb2hhIHByb3RvY29sLiBGb3IgZWFjaCBtZXNzYWdlLCBpbmRpY2F0ZSB0aGUgdGltZSBhdCB3aGljaCBlYWNoIHRyYW5zbWlzc2lvbiBiZWdpbnMuIFNlcGFyYXRlIGVhY2ggdmFsdWUgd2l0aCBhIGNvbW1hIGFuZCBubyBzcGFjZXMuIiwiV2hpY2ggbWVzc2FnZXMgdHJhbnNtaXQgc3VjY2Vzc2Z1bGx5PyBXcml0ZSB5b3VyIGFuc3dlciBhcyBhIGNvbW1hIHNlcGVyYXRlZCBsaXN0IHdpdGggbm8gc3BhY2VzIHVzaW5nIHRoZSBtZXNzYWdlcycgbnVtYmVycyJdfQ=='/><input id='CSMAjson' type='hidden' value='eyJxdWVzdGlvbnMiOlt7InR5cGUiOiJzdHJpbmciLCJxdWVzdGlvbiI6IlN1cHBvc2UgYWxsIG5vZGVzIGFyZSBpbXBsZW1lbnRpbmcgQ2FycmllciBTZW5zZSBNdWx0aXBsZSBBY2Nlc3MgKENTTUEpLCBidXQgd2l0aG91dCBjb2xsaXNpb24gZGV0ZWN0aW9uLiBTdXBwb3NlIHRoYXQgdGhlIHRpbWUgZnJvbSB3aGVuIGEgbWVzc2FnZSB0cmFuc21pc3Npb24gYmVnaW5zIHVudGlsIGl0IGlzIGJlZ2lubmluZyB0byBiZSByZWNlaXZlZCBhdCBvdGhlciBub2RlcyBpcyAwLjQgdGltZSB1bml0cy4gKFRodXMgaWYgYSBub2RlIGJlZ2lucyB0cmFuc21pdHRpbmcgYSBtZXNzYWdlIGF0IHQ9Mi4wIGFuZCB0cmFuc21pdHMgdGhhdCBtZXNzYWdlIHVudGlsIHQ9My4wLCB0aGVuIGFueSBub2RlIHBlcmZvcm1pbmcgY2FycmllciBzZW5zaW5nIGluIHRoZSBpbnRlcnZhbCBbMi40LCAzLjRdIHdpbGwgc2Vuc2UgdGhlIGNoYW5uZWwgYnVzeS4pIEZvciBlYWNoIG1lc3NhZ2UsIGluZGljYXRlIHRoZSB0aW1lIGF0IHdoaWNoIGVhY2ggbWVzc2FnZSB0cmFuc21pc3Npb24gYmVnaW5zLCBvciBpbmRpY2F0ZSB0aGF0IG1lc3NhZ2UgdHJhbnNtaXNzaW9uIGRvZXMgbm90IGJlZ2luIGR1ZSB0byBhIGNoYW5uZWwgdGhhdCBpcyBzZW5zZWQgYnVzeSB3aGVuIHRoYXQgbWVzc2FnZSBhcnJpdmVzLiBTZXBhcmF0ZSBlYWNoIHZhbHVlIHdpdGggYSBjb21tYSBhbmQgbm8gc3BhY2VzLCBhbmQgaWYgdGhlIGNoYW5uZWwgaXMgc2Vuc2VkIGJ1c3ksIHN1YnN0aXR1dGUgaXQgd2l0aCAncyciLCJhbnN3ZXIiOiIwLjUscywyLjUscyw0LjQscyIsImhpbnQiOiJGb3IgbW9yZSBpbmZvcm1hdGlvbiBvbiB0aGUgQ1NNQShcL0NEKSBwcm90b2NvbCwgc2VlIGNoYXB0ZXIgNi4zLjIgaW4gdGhlIHRleHQuIiwic29sdXRpb24iOiIwLjUscywyLjUscyw0LjQscyJ9LHsidHlwZSI6InN0cmluZyIsInF1ZXN0aW9uIjoiV2hpY2ggbWVzc2FnZXMgdHJhbnNtaXR0ZWQgc3VjY2Vzc2Z1bGx5PyBXcml0ZSB5b3VyIGFuc3dlciBhcyBhIGNvbW1hIHNlcGVyYXRlZCBsaXN0IHdpdGggbm8gc3BhY2VzIHVzaW5nIHRoZSBtZXNzYWdlcycgbnVtYmVycyIsImFuc3dlciI6IjEsMyw1IiwiaGludCI6IkZvciBtb3JlIGluZm9ybWF0aW9uIG9uIHRoZSBDU01BKFwvQ0QpIHByb3RvY29sLCBzZWUgY2hhcHRlciA2LjMuMiBpbiB0aGUgdGV4dC4iLCJzb2x1dGlvbiI6IjEsMyw1In1dLCJzb2x1dGlvbiI6Ilx0MS4gVGhlIGxpc3Qgb2YgdGltZXMgZm9yIGZyYW1lIHRyYW5zbWlzc2lvbnMgaXM6IDAuNSxzLDIuNSxzLDQuNCxzXG5cdDxiclwvPlxuXHQ8YnJcLz5cblx0Mi4gVGhlIGxpc3Qgb2Ygc3VjY2Vzc2Z1bCBmcmFtZXMgaXM6IDEsMyw1XG5cdDxiclwvPiIsInF1ZXN0aW9uX2xpc3QiOlsiU3VwcG9zZSBhbGwgbm9kZXMgYXJlIGltcGxlbWVudGluZyBDYXJyaWVyIFNlbnNlIE11bHRpcGxlIEFjY2VzcyAoQ1NNQSksIGJ1dCB3aXRob3V0IGNvbGxpc2lvbiBkZXRlY3Rpb24uIFN1cHBvc2UgdGhhdCB0aGUgdGltZSBmcm9tIHdoZW4gYSBtZXNzYWdlIHRyYW5zbWlzc2lvbiBiZWdpbnMgdW50aWwgaXQgaXMgYmVnaW5uaW5nIHRvIGJlIHJlY2VpdmVkIGF0IG90aGVyIG5vZGVzIGlzIDAuNCB0aW1lIHVuaXRzLiAoVGh1cyBpZiBhIG5vZGUgYmVnaW5zIHRyYW5zbWl0dGluZyBhIG1lc3NhZ2UgYXQgdD0yLjAgYW5kIHRyYW5zbWl0cyB0aGF0IG1lc3NhZ2UgdW50aWwgdD0zLjAsIHRoZW4gYW55IG5vZGUgcGVyZm9ybWluZyBjYXJyaWVyIHNlbnNpbmcgaW4gdGhlIGludGVydmFsIFsyLjQsIDMuNF0gd2lsbCBzZW5zZSB0aGUgY2hhbm5lbCBidXN5LikgRm9yIGVhY2ggbWVzc2FnZSwgaW5kaWNhdGUgdGhlIHRpbWUgYXQgd2hpY2ggZWFjaCBtZXNzYWdlIHRyYW5zbWlzc2lvbiBiZWdpbnMsIG9yIGluZGljYXRlIHRoYXQgbWVzc2FnZSB0cmFuc21pc3Npb24gZG9lcyBub3QgYmVnaW4gZHVlIHRvIGEgY2hhbm5lbCB0aGF0IGlzIHNlbnNlZCBidXN5IHdoZW4gdGhhdCBtZXNzYWdlIGFycml2ZXMuIFNlcGFyYXRlIGVhY2ggdmFsdWUgd2l0aCBhIGNvbW1hIGFuZCBubyBzcGFjZXMsIGFuZCBpZiB0aGUgY2hhbm5lbCBpcyBzZW5zZWQgYnVzeSwgc3Vic3RpdHV0ZSBpdCB3aXRoICdzJyIsIldoaWNoIG1lc3NhZ2VzIHRyYW5zbWl0dGVkIHN1Y2Nlc3NmdWxseT8gV3JpdGUgeW91ciBhbnN3ZXIgYXMgYSBjb21tYSBzZXBlcmF0ZWQgbGlzdCB3aXRoIG5vIHNwYWNlcyB1c2luZyB0aGUgbWVzc2FnZXMnIG51bWJlcnMiXX0='/><input id='CSMA-CDjson' type='hidden' value='eyJxdWVzdGlvbnMiOlt7InR5cGUiOiJzdHJpbmciLCJxdWVzdGlvbiI6IlN1cHBvc2UgYWxsIG5vZGVzIGFyZSBpbXBsZW1lbnRpbmcgQ2FycmllciBTZW5zZSBNdWx0aXBsZSBBY2Nlc3MgKENTTUEpLCB3aXRoIGNvbGxpc2lvbiBkZXRlY3Rpb24gKENTTUFcL0NEKS4gU3VwcG9zZSB0aGF0IHRoZSB0aW1lIGZyb20gd2hlbiBhIG1lc3NhZ2UgdHJhbnNtaXNzaW9uIGJlZ2lucyB1bnRpbCBpdCBpcyBiZWdpbm5pbmcgdG8gYmUgcmVjZWl2ZWQgYXQgb3RoZXIgbm9kZXMgaXMgMC40IHRpbWUgdW5pdHMsIGFuZCBhc3N1bWUgdGhhdCBhIG5vZGUgY2FuIHN0b3AgdHJhbnNtaXNzaW9uIGluc3RhbnRhbmVvdXNseSB3aGVuIGEgbWVzc2FnZSBjb2xsaXNpb24gaXMgZGV0ZWN0ZWQuIChUaHVzIGlmIGEgbm9kZSBiZWdpbnMgdHJhbnNtaXR0aW5nIGEgbWVzc2FnZSBhdCB0PTIuMCBhbmQgdHJhbnNtaXRzIHRoYXQgbWVzc2FnZSB1bnRpbCB0PTMuMCwgdGhlbiBhbnkgbm9kZSBwZXJmb3JtaW5nIGNhcnJpZXIgc2Vuc2luZyBpbiB0aGUgaW50ZXJ2YWwgWzIuNCwgMy40XSB3aWxsIHNlbnNlIHRoZSBjaGFubmVsIGJ1c3kuKSBGb3IgZWFjaCBtZXNzYWdlLCBpbmRpY2F0ZSB0aGUgdGltZSBhdCB3aGljaCBlYWNoIG1lc3NhZ2UgdHJhbnNtaXNzaW9uIGJlZ2lucywgb3IgaW5kaWNhdGUgdGhhdCBtZXNzYWdlIHRyYW5zbWlzc2lvbiBkb2VzIG5vdCBiZWdpbiBkdWUgdG8gYSBjaGFubmVsIHRoYXQgaXMgc2Vuc2VkIGJ1c3kgd2hlbiB0aGF0IG1lc3NhZ2UgYXJyaXZlcy4gU2VwYXJhdGUgZWFjaCB2YWx1ZSB3aXRoIGEgY29tbWEgYW5kIG5vIHNwYWNlcywgYW5kIGlmIHRoZSBjaGFubmVsIGlzIHNlbnNlZCBidXN5LCBzdWJzdGl0dXRlIGl0IHdpdGggJ3MnIiwiYW5zd2VyIjoiMC41LHMsMi41LHMsNC40LHMiLCJoaW50IjoiRm9yIG1vcmUgaW5mb3JtYXRpb24gb24gdGhlIENTTUEoXC9DRCkgcHJvdG9jb2wsIHNlZSBjaGFwdGVyIDYuMy4yIGluIHRoZSB0ZXh0LiIsInNvbHV0aW9uIjoiMC41LHMsMi41LHMsNC40LHMifSx7InR5cGUiOiJzdHJpbmciLCJxdWVzdGlvbiI6IldoaWNoIG1lc3NhZ2VzIHRyYW5zbWl0dGVkIHN1Y2Nlc3NmdWxseT8gV3JpdGUgeW91ciBhbnN3ZXIgYXMgYSBjb21tYSBzZXBlcmF0ZWQgbGlzdCB3aXRoIG5vIHNwYWNlcyB1c2luZyB0aGUgbWVzc2FnZXMnIG51bWJlcnMiLCJhbnN3ZXIiOiIxLDMsNSIsImhpbnQiOiJGb3IgbW9yZSBpbmZvcm1hdGlvbiBvbiB0aGUgQ1NNQShcL0NEKSBwcm90b2NvbCwgc2VlIGNoYXB0ZXIgNi4zLjIgaW4gdGhlIHRleHQuIiwic29sdXRpb24iOiIxLDMsNSJ9LHsidHlwZSI6InN0cmluZyIsInF1ZXN0aW9uIjoiQXQgd2hhdCB0aW1lIGRpZCBlYWNoIG1lc3NhZ2Ugc3RvcCB0cmFuc21pdHRpbmcgZHVlIHRvIGEgY29sbGlzaW9uLiBXcml0ZSB5b3VyIGFuc3dlciBhcyBhIGNvbW1hIHNlcGVyYXRlZCBsaXN0IHdpdGggbm8gc3BhY2VzIHVzaW5nIHRoZSBtZXNzYWdlcycgbnVtYmVycyBpbiBvcmRlciwgYW5kIGlmIGEgbWVzc2FnZSBkaWRuJ3Qgc3RvcCwgd3JpdGUgJ3gnIGZvciB0aGF0IG1lc3NhZ2UiLCJhbnN3ZXIiOiJ4LHgseCx4LHgseCIsImhpbnQiOiJGb3IgbW9yZSBpbmZvcm1hdGlvbiBvbiB0aGUgQ1NNQShcL0NEKSBwcm90b2NvbCwgc2VlIGNoYXB0ZXIgNi4zLjIgaW4gdGhlIHRleHQuIiwic29sdXRpb24iOiJ4LHgseCx4LHgseCJ9XSwic29sdXRpb24iOiJcdDEuIFRoZSBsaXN0IG9mIHRpbWVzIGZvciBmcmFtZSB0cmFuc21pc3Npb25zIGlzOiAwLjUscywyLjUscyw0LjQsc1xuXHQ8YnJcLz5cblx0PGJyXC8+XG5cdDIuIFRoZSBsaXN0IG9mIHN1Y2Nlc3NmdWwgZnJhbWVzIGlzOiAxLDMsNVxuXHQ8YnJcLz5cblx0PGJyXC8+XG5cdDMuIFRoZSBsaXN0IG9mIHN0b3BwZWQgcGFja2V0IHRpbWVzIGlzOiB4LHgseCx4LHgseFxuXHQ8YnJcLz4iLCJxdWVzdGlvbl9saXN0IjpbIlN1cHBvc2UgYWxsIG5vZGVzIGFyZSBpbXBsZW1lbnRpbmcgQ2FycmllciBTZW5zZSBNdWx0aXBsZSBBY2Nlc3MgKENTTUEpLCB3aXRoIGNvbGxpc2lvbiBkZXRlY3Rpb24gKENTTUFcL0NEKS4gU3VwcG9zZSB0aGF0IHRoZSB0aW1lIGZyb20gd2hlbiBhIG1lc3NhZ2UgdHJhbnNtaXNzaW9uIGJlZ2lucyB1bnRpbCBpdCBpcyBiZWdpbm5pbmcgdG8gYmUgcmVjZWl2ZWQgYXQgb3RoZXIgbm9kZXMgaXMgMC40IHRpbWUgdW5pdHMsIGFuZCBhc3N1bWUgdGhhdCBhIG5vZGUgY2FuIHN0b3AgdHJhbnNtaXNzaW9uIGluc3RhbnRhbmVvdXNseSB3aGVuIGEgbWVzc2FnZSBjb2xsaXNpb24gaXMgZGV0ZWN0ZWQuIChUaHVzIGlmIGEgbm9kZSBiZWdpbnMgdHJhbnNtaXR0aW5nIGEgbWVzc2FnZSBhdCB0PTIuMCBhbmQgdHJhbnNtaXRzIHRoYXQgbWVzc2FnZSB1bnRpbCB0PTMuMCwgdGhlbiBhbnkgbm9kZSBwZXJmb3JtaW5nIGNhcnJpZXIgc2Vuc2luZyBpbiB0aGUgaW50ZXJ2YWwgWzIuNCwgMy40XSB3aWxsIHNlbnNlIHRoZSBjaGFubmVsIGJ1c3kuKSBGb3IgZWFjaCBtZXNzYWdlLCBpbmRpY2F0ZSB0aGUgdGltZSBhdCB3aGljaCBlYWNoIG1lc3NhZ2UgdHJhbnNtaXNzaW9uIGJlZ2lucywgb3IgaW5kaWNhdGUgdGhhdCBtZXNzYWdlIHRyYW5zbWlzc2lvbiBkb2VzIG5vdCBiZWdpbiBkdWUgdG8gYSBjaGFubmVsIHRoYXQgaXMgc2Vuc2VkIGJ1c3kgd2hlbiB0aGF0IG1lc3NhZ2UgYXJyaXZlcy4gU2VwYXJhdGUgZWFjaCB2YWx1ZSB3aXRoIGEgY29tbWEgYW5kIG5vIHNwYWNlcywgYW5kIGlmIHRoZSBjaGFubmVsIGlzIHNlbnNlZCBidXN5LCBzdWJzdGl0dXRlIGl0IHdpdGggJ3MnIiwiV2hpY2ggbWVzc2FnZXMgdHJhbnNtaXR0ZWQgc3VjY2Vzc2Z1bGx5PyBXcml0ZSB5b3VyIGFuc3dlciBhcyBhIGNvbW1hIHNlcGVyYXRlZCBsaXN0IHdpdGggbm8gc3BhY2VzIHVzaW5nIHRoZSBtZXNzYWdlcycgbnVtYmVycyIsIkF0IHdoYXQgdGltZSBkaWQgZWFjaCBtZXNzYWdlIHN0b3AgdHJhbnNtaXR0aW5nIGR1ZSB0byBhIGNvbGxpc2lvbi4gV3JpdGUgeW91ciBhbnN3ZXIgYXMgYSBjb21tYSBzZXBlcmF0ZWQgbGlzdCB3aXRoIG5vIHNwYWNlcyB1c2luZyB0aGUgbWVzc2FnZXMnIG51bWJlcnMgaW4gb3JkZXIsIGFuZCBpZiBhIG1lc3NhZ2UgZGlkbid0IHN0b3AsIHdyaXRlICd4JyBmb3IgdGhhdCBtZXNzYWdlIl19'/>	<script type='text/javascript'>
		$(document).on('click', '#chooseQsubmit', function() {
			var choice = $('#chooseQ').val();
			var json = $('#' + choice + 'json').val();
			if(json == null) {
				console.log('json null');
				return;
			}
			//console.log(json);
			var xmlhttp = new XMLHttpRequest();
			xmlhttp.open("POST", "collisions.php");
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
			<label for="chooseQ">Select Protocol</label>
			<select id="chooseQ" class="form-control"><option>Aloha</option><option>Slotted-Aloha</option><option>CSMA</option><option>CSMA-CD</option>			</select>
			<button type="button" id="chooseQsubmit" class="btn btn-outline-info mt-2">Select</button>
		</div>
	</div>
	<button type="button" id="chooseQback" class="btn btn-outline-info ml-2 mt-1 d-none">Change Protocol</button><!-- End of the main container that holds the problem -->
</div>
<!-- This container holds the copyright and contact info -->

  <p>We greatly appreciate the work of John Broderick (UMass '21) in helping to develop these interactive problems.</p>
  <p> Copyright © 2010-2025 J.F. Kurose, K.W. Ross<br />Comments welcome and appreciated: kurose@cs.umass.edu<br></p>
</div>

</body>

</html>